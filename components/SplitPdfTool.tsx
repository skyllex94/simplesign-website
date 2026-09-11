"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.3.289/build/pdf.worker.min.mjs";

const MAX_BYTES = 100 * 1024 * 1024; // 100 MB
const MAX_PAGES = 200;

function formatMB(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Parse "1-3, 5, 8-10" (1-indexed) into sorted 0-indexed page indices. */
function parseRange(input: string, numPages: number): number[] | null {
  const out = new Set<number>();
  const parts = input.split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0) return null;
  for (const part of parts) {
    const m = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) return null;
    let a = parseInt(m[1], 10);
    let b = m[2] ? parseInt(m[2], 10) : a;
    if (a < 1 || b < 1 || a > numPages || b > numPages) return null;
    if (a > b) [a, b] = [b, a];
    for (let p = a; p <= b; p++) out.add(p - 1);
  }
  return [...out].sort((x, y) => x - y);
}

type Part = { name: string; url: string; size: number };

export default function SplitPdfTool() {
  const [fileName, setFileName] = useState("");
  const [inputBytes, setInputBytes] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [loadingPreviews, setLoadingPreviews] = useState(false);
  const [previewDone, setPreviewDone] = useState(0);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [mode, setMode] = useState<"remove" | "keep">("remove");
  const [rangeInput, setRangeInput] = useState("");
  const [rangeError, setRangeError] = useState("");
  const [everyN, setEveryN] = useState(1);
  const [busy, setBusy] = useState<"none" | "selected" | "split">("none");
  const [selectedUrl, setSelectedUrl] = useState("");
  const [selectedBytes, setSelectedBytes] = useState(0);
  const [parts, setParts] = useState<Part[]>([]);
  const [zipUrl, setZipUrl] = useState("");
  const [zipBytes, setZipBytes] = useState(0);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const bufRef = useRef<ArrayBuffer | null>(null);
  const baseRef = useRef("document");
  const inputRef = useRef<HTMLInputElement>(null);
  const urlsRef = useRef<string[]>([]);

  const trackUrl = (url: string) => {
    urlsRef.current.push(url);
    return url;
  };
  const clearOutputs = () => {
    for (const u of urlsRef.current) URL.revokeObjectURL(u);
    urlsRef.current = [];
    setSelectedUrl("");
    setSelectedBytes(0);
    setParts([]);
    setZipUrl("");
    setZipBytes(0);
  };

  useEffect(() => {
    return () => {
      for (const u of urlsRef.current) URL.revokeObjectURL(u);
    };
  }, []);

  const handleFile = useCallback(async (file: File | undefined | null) => {
    if (!file) return;
    clearOutputs();
    setError("");
    setThumbs([]);
    setSelected(new Set());
    setRangeInput("");
    setRangeError("");
    setNumPages(0);

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please drop a PDF file (.pdf).");
      return;
    }
    if (file.size === 0) {
      setError("That file looks empty. Try a different PDF.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Files up to 100 MB are supported in this free tool.");
      return;
    }
    const buf = await file.arrayBuffer();
    if (new TextDecoder().decode(buf.slice(0, 5)) !== "%PDF-") {
      setError("That doesn't look like a valid PDF.");
      return;
    }
    bufRef.current = buf;
    baseRef.current = file.name.replace(/\.pdf$/i, "") || "document";
    setFileName(file.name);
    setInputBytes(file.size);

    // Page count via pdf-lib (fast, lossless later too).
    try {
      const src = await PDFDocument.load(buf.slice(0), { ignoreEncryption: true });
      const count = src.getPageCount();
      if (count > MAX_PAGES) {
        setError(`This PDF has ${count} pages — the free tool supports up to ${MAX_PAGES}.`);
        bufRef.current = null;
        return;
      }
      setNumPages(count);
      setSelected(new Set(Array.from({ length: count }, (_, i) => i)));
      setRangeInput(`1-${count}`);
    } catch {
      setError("Couldn't read that PDF. If it's password-protected, unlock it first.");
      bufRef.current = null;
      return;
    }

    // Thumbnails via pdf.js (progressive).
    setLoadingPreviews(true);
    setPreviewDone(0);
    try {
      const pdf = await pdfjsLib.getDocument({ data: buf.slice(0) }).promise;
      const arr: string[] = new Array(pdf.numPages).fill("");
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 0.4 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Your browser blocked canvas rendering.");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvas, viewport }).promise;
        arr[i - 1] = canvas.toDataURL("image/jpeg", 0.6);
        canvas.width = 0;
        canvas.height = 0;
        page.cleanup();
        setPreviewDone(i);
        setThumbs([...arr]);
      }
    } catch {
      // Thumbnails are a nicety — selection still works via ranges.
      setError((prev) => prev || "Previews failed, but you can still select pages by range below.");
    } finally {
      setLoadingPreviews(false);
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      void handleFile(e.dataTransfer.files?.[0]);
    },
    [handleFile]
  );

  const toggle = (i: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
    clearOutputs();
  };

  const applyRange = () => {
    const idx = parseRange(rangeInput, numPages);
    if (!idx) {
      setRangeError(`Use e.g. "1-3, 5" with pages 1–${numPages}.`);
      return;
    }
    setRangeError("");
    setSelected(new Set(idx));
    clearOutputs();
  };

  const downloadSelected = async () => {
    const buf = bufRef.current;
    // "keep" = selected pages become the new PDF.
    // "remove" = everything EXCEPT selected pages becomes the new PDF.
    const idx =
      mode === "keep"
        ? [...selected].sort((a, b) => a - b)
        : Array.from({ length: numPages }, (_, i) => i).filter(
            (i) => !selected.has(i)
          );
    if (!buf || selected.size === 0) {
      setError("Select at least one page first.");
      return;
    }
    if (idx.length === 0) {
      setError("You can't remove every page — keep at least one.");
      return;
    }
    setBusy("selected");
    setError("");
    try {
      const src = await PDFDocument.load(buf.slice(0));
      const out = await PDFDocument.create();
      const pages = await out.copyPages(src, idx);
      pages.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      const blob = new Blob([bytes as unknown as BlobPart], { type: "application/pdf" });
      const url = trackUrl(URL.createObjectURL(blob));
      if (selectedUrl) URL.revokeObjectURL(selectedUrl);
      setSelectedUrl(url);
      setSelectedBytes(blob.size);
    } catch {
      setError("Couldn't build that PDF. Try again.");
    } finally {
      setBusy("none");
    }
  };

  const splitEvery = async () => {
    const buf = bufRef.current;
    const n = Math.floor(everyN);
    if (!buf || numPages === 0) {
      setError("Drop a PDF first.");
      return;
    }
    if (!Number.isFinite(n) || n < 1 || n > numPages) {
      setError(`Enter a number between 1 and ${numPages}.`);
      return;
    }
    setBusy("split");
    setError("");
    try {
      const src = await PDFDocument.load(buf.slice(0));
      const zip = new JSZip();
      const newParts: Part[] = [];
      let partNo = 1;
      for (let start = 0; start < numPages; start += n, partNo++) {
        const idx: number[] = [];
        for (let p = start; p < Math.min(start + n, numPages); p++) idx.push(p);
        const out = await PDFDocument.create();
        const pages = await out.copyPages(src, idx);
        pages.forEach((pg) => out.addPage(pg));
        const bytes = await out.save();
        const name = `${baseRef.current}-part-${partNo}.pdf`;
        zip.file(name, bytes);
        if (newParts.length < 20) {
          const blob = new Blob([bytes as unknown as BlobPart], { type: "application/pdf" });
          newParts.push({ name, url: trackUrl(URL.createObjectURL(blob)), size: blob.size });
        }
      }
      const zipBlob = await zip.generateAsync({ type: "blob" });
      const zUrl = trackUrl(URL.createObjectURL(zipBlob));
      setParts(newParts);
      setZipUrl(zUrl);
      setZipBytes(zipBlob.size);
      if (newParts.length < Math.ceil(numPages / n)) {
        // individual links capped; zip has everything — no error, just info via title.
      }
    } catch {
      setError("Couldn't split that PDF. Try again.");
    } finally {
      setBusy("none");
    }
  };

  const selCount = selected.size;
  const keepCount = mode === "keep" ? selCount : numPages - selCount;
  const selName =
    mode === "keep"
      ? `${baseRef.current}-extracted-${keepCount}-pages.pdf`
      : `${baseRef.current}-without-${selCount}-pages.pdf`;

  return (
    <div className="tool-card" aria-live="polite">
      <div
        className={`dropzone${dragOver ? " dragover" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        aria-label="Drop a PDF here or click to choose a file"
      >
        <div style={{ fontSize: "2rem" }} aria-hidden="true">⇪</div>
        <p style={{ fontWeight: 800, fontSize: "1.1rem" }}>
          {fileName ? fileName : "Drop your PDF here"}
        </p>
        <p style={{ opacity: 0.7, fontSize: "0.92rem" }}>
          or <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>click to choose</span> • max 100 MB, {MAX_PAGES} pages
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          style={{ display: "none" }}
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
      </div>

      {numPages > 0 && (
        <p style={{ marginTop: "1rem", fontSize: "0.92rem", opacity: 0.8 }}>
          <strong>{numPages} pages</strong> • {formatMB(inputBytes)} •{" "}
          {mode === "remove" ? (
            <strong>
              {selCount} to remove, {numPages - selCount} kept
            </strong>
          ) : (
            <strong>{selCount} selected to keep</strong>
          )}
        </p>
      )}

      {numPages > 0 && (
        <>
          <fieldset style={{ border: "none", marginTop: "1.25rem" }}>
            <legend style={{ fontWeight: 800, marginBottom: "0.6rem" }}>
              What should happen to the selected pages?
            </legend>
            <div className="preset-row" role="radiogroup" aria-label="Remove or keep selected pages">
              <label className={`preset${mode === "remove" ? " active" : ""}`}>
                <input
                  type="radio"
                  name="mode"
                  value="remove"
                  checked={mode === "remove"}
                  onChange={() => {
                    setMode("remove");
                    clearOutputs();
                  }}
                  style={{ accentColor: "var(--primary-color)" }}
                />
                <span>
                  <strong>Remove them</strong>
                  <small>Delete selected pages, keep the rest</small>
                </span>
              </label>
              <label className={`preset${mode === "keep" ? " active" : ""}`}>
                <input
                  type="radio"
                  name="mode"
                  value="keep"
                  checked={mode === "keep"}
                  onChange={() => {
                    setMode("keep");
                    clearOutputs();
                  }}
                  style={{ accentColor: "var(--primary-color)" }}
                />
                <span>
                  <strong>Keep only them</strong>
                  <small>Extract selected pages into a new PDF</small>
                </span>
              </label>
            </div>
          </fieldset>
          <div style={{ display: "flex", gap: "0.6rem", marginTop: "1rem", flexWrap: "wrap" }}>
            <button className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.88rem" }} onClick={() => { setSelected(new Set(Array.from({ length: numPages }, (_, i) => i))); clearOutputs(); }}>
              Select all
            </button>
            <button className="btn btn-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.88rem" }} onClick={() => { setSelected(new Set()); clearOutputs(); }}>
              Clear
            </button>
            <button
              className="btn btn-secondary"
              style={{ padding: "0.5rem 1rem", fontSize: "0.88rem" }}
              onClick={() => {
                setSelected((prev) => {
                  const next = new Set<number>();
                  for (let i = 0; i < numPages; i++) if (!prev.has(i)) next.add(i);
                  return next;
                });
                clearOutputs();
              }}
            >
              Invert
            </button>
          </div>

          {loadingPreviews && (
            <p style={{ marginTop: "1rem", fontSize: "0.9rem", opacity: 0.75 }}>
              Loading page previews {previewDone}/{numPages}…
            </p>
          )}
          {thumbs.some(Boolean) && (
            <div className={`thumb-grid${mode === "remove" ? " remove-mode" : ""}`} role="group" aria-label={mode === "remove" ? "Click pages to mark for removal" : "Click pages to select"}>
              {thumbs.map((src, i) =>
                src ? (
                  <button
                    key={i}
                    type="button"
                    className={`thumb${selected.has(i) ? " selected" : ""}`}
                    onClick={() => toggle(i)}
                    aria-pressed={selected.has(i)}
                    aria-label={`Page ${i + 1}${selected.has(i) ? (mode === "remove" ? ", marked for removal" : ", selected") : ""}`}
                  >
                    <img src={src} alt={`Page ${i + 1} preview`} loading="lazy" />
                    <span>{i + 1}</span>
                  </button>
                ) : null
              )}
            </div>
          )}

          <div style={{ marginTop: "1.5rem", display: "grid", gap: "0.6rem" }}>
            <label htmlFor="range" style={{ fontWeight: 800 }}>
              Or type pages to {mode === "remove" ? "remove" : "keep"}{" "}
              <span style={{ fontWeight: 400, opacity: 0.7 }}>(e.g. 1-3, 5, 8-10)</span>
            </label>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <input
                id="range"
                value={rangeInput}
                onChange={(e) => setRangeInput(e.target.value)}
                placeholder={`1-${numPages}`}
                inputMode="text"
                style={{
                  flex: "1 1 220px",
                  padding: "0.7rem 1rem",
                  borderRadius: "0.7rem",
                  border: "1px solid var(--border-color)",
                  background: "var(--bg-color)",
                  color: "var(--text-color)",
                  font: "inherit",
                }}
              />
              <button className="btn btn-secondary" onClick={applyRange}>
                Apply
              </button>
            </div>
            {rangeError && <p role="alert" style={{ color: "#dc2626", fontWeight: 600, fontSize: "0.9rem" }}>{rangeError}</p>}
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
            <button
              className="btn btn-primary"
              onClick={() => void downloadSelected()}
              disabled={selCount === 0 || busy !== "none"}
              style={{ opacity: selCount === 0 || busy !== "none" ? 0.6 : 1 }}
            >
              {busy === "selected"
                ? "Building…"
                : mode === "remove"
                  ? `Remove ${selCount} page${selCount === 1 ? "" : "s"} & download`
                  : `Download ${selCount} page${selCount === 1 ? "" : "s"} as PDF`}
            </button>
            {selectedUrl && (
              <a className="btn btn-secondary" href={selectedUrl} download={selName}>
                Save {formatMB(selectedBytes)}
              </a>
            )}
          </div>

          <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border-color)" }}>
            <h3>Split into multiple files</h3>
            <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap", marginTop: "0.6rem" }}>
              <label htmlFor="everyn">Split every</label>
              <input
                id="everyn"
                type="number"
                min={1}
                max={numPages}
                value={everyN}
                onChange={(e) => setEveryN(parseInt(e.target.value, 10) || 1)}
                style={{
                  width: "90px",
                  padding: "0.6rem 0.8rem",
                  borderRadius: "0.7rem",
                  border: "1px solid var(--border-color)",
                  background: "var(--bg-color)",
                  color: "var(--text-color)",
                  font: "inherit",
                }}
              />
              <span style={{ opacity: 0.7 }}>page(s)</span>
              <button
                className="btn btn-secondary"
                onClick={() => void splitEvery()}
                disabled={busy !== "none"}
                style={{ opacity: busy !== "none" ? 0.6 : 1 }}
              >
                {busy === "split" ? "Splitting…" : "Split & ZIP"}
              </button>
              {zipUrl && (
                <a className="btn btn-primary" href={zipUrl} download={`${baseRef.current}-split.zip`}>
                  Download ZIP ({formatMB(zipBytes)})
                </a>
              )}
            </div>
            {parts.length > 0 && (
              <ul style={{ marginTop: "1rem", display: "grid", gap: "0.4rem", fontSize: "0.92rem" }}>
                {parts.map((p) => (
                  <li key={p.name}>
                    <a href={p.url} download={p.name} style={{ color: "var(--primary-color)", fontWeight: 600 }}>
                      {p.name}
                    </a>{" "}
                    <span style={{ opacity: 0.65 }}>({formatMB(p.size)})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {error && (
        <p role="alert" style={{ marginTop: "1rem", color: "#dc2626", fontWeight: 600 }}>
          {error}
        </p>
      )}

      <p style={{ marginTop: "1.5rem", fontSize: "0.82rem", opacity: 0.65 }}>
        100% private — splitting happens in your browser, files never leave your device.
        Pages are copied losslessly, so text stays selectable and quality is unchanged.
      </p>
    </div>
  );
}
