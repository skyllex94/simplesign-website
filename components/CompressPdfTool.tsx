"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import { jsPDF } from "jspdf";

// Pin worker to installed version so static export works without bundling a worker file.
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.3.289/build/pdf.worker.min.mjs";

type PresetKey = "high" | "balanced" | "strong";

const PRESETS: Record<
  PresetKey,
  { label: string; hint: string; scale: number; jpegQuality: number }
> = {
  high: {
    label: "High quality",
    hint: "Best readability, modest savings",
    scale: 2.0,
    jpegQuality: 0.85,
  },
  balanced: {
    label: "Balanced (recommended)",
    hint: "Great size savings, still crisp",
    scale: 1.5,
    jpegQuality: 0.7,
  },
  strong: {
    label: "Strong compression",
    hint: "Smallest file, softer text",
    scale: 1.15,
    jpegQuality: 0.55,
  },
};

const MAX_BYTES = 100 * 1024 * 1024; // 100 MB
const MAX_PAGES = 100;

function formatMB(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

type Status = "idle" | "working" | "done" | "error";

export default function CompressPdfTool() {
  const [fileName, setFileName] = useState<string>("");
  const [inputBytes, setInputBytes] = useState<number>(0);
  const [preset, setPreset] = useState<PresetKey>("balanced");
  const [status, setStatus] = useState<Status>("idle");
  const [pageDone, setPageDone] = useState(0);
  const [pageTotal, setPageTotal] = useState(0);
  const [outputUrl, setOutputUrl] = useState<string>("");
  const [outputBytes, setOutputBytes] = useState(0);
  const [outputName, setOutputName] = useState("");
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<ArrayBuffer | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Revoke old object URL to avoid leaks.
  useEffect(() => {
    return () => {
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [outputUrl]);

  const resetForNewFile = (url: string) => {
    if (url) URL.revokeObjectURL(url);
    setOutputUrl("");
    setOutputBytes(0);
    setPageDone(0);
    setPageTotal(0);
    setStatus("idle");
    setError("");
  };

  const handleFile = useCallback(
    async (file: File | undefined | null) => {
      if (!file) return;
      resetForNewFile(outputUrl);
      setError("");

      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setError("Please drop a PDF file (.pdf).");
        setStatus("error");
        return;
      }
      if (file.size === 0) {
        setError("That file looks empty. Try a different PDF.");
        setStatus("error");
        return;
      }
      if (file.size > MAX_BYTES) {
        setError("Files up to 100 MB are supported in this free tool. Try a smaller PDF.");
        setStatus("error");
        return;
      }
      const buf = await file.arrayBuffer();
      // Quick magic check: PDFs start with %PDF
      const head = new TextDecoder().decode(buf.slice(0, 5));
      if (head !== "%PDF-") {
        setError("That doesn't look like a valid PDF. Please try another file.");
        setStatus("error");
        return;
      }
      fileRef.current = buf;
      setFileName(file.name);
      setInputBytes(file.size);
      setStatus("idle");
    },
    [outputUrl]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      void handleFile(e.dataTransfer.files?.[0]);
    },
    [handleFile]
  );

  const compress = useCallback(async () => {
    const buf = fileRef.current;
    if (!buf) {
      setError("Drop a PDF first.");
      setStatus("error");
      return;
    }
    const { scale, jpegQuality } = PRESETS[preset];
    setStatus("working");
    setError("");
    setPageDone(0);
    try {
      const pdf = await pdfjsLib.getDocument({ data: buf.slice(0) }).promise;
      if (pdf.numPages > MAX_PAGES) {
        throw new Error(
          `This PDF has ${pdf.numPages} pages — the free tool supports up to ${MAX_PAGES} pages. Try splitting it first.`
        );
      }
      setPageTotal(pdf.numPages);

      let doc: jsPDF | null = null;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Your browser blocked canvas rendering.");
        // White background so transparent PDFs don't turn black.
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvas, viewport }).promise;

        // Points ≈ CSS px at 96dpi → 0.75. Keep page ratio from the canvas.
        const wPt = (canvas.width * 72) / 96;
        const hPt = (canvas.height * 72) / 96;
        const orientation = wPt > hPt ? "l" : "p";
        const img = canvas.toDataURL("image/jpeg", jpegQuality);
        if (!doc) {
          doc = new jsPDF({
            unit: "pt",
            format: [wPt, hPt],
            orientation,
            compress: true,
          });
          doc.addImage(img, "JPEG", 0, 0, wPt, hPt);
        } else {
          doc.addPage([wPt, hPt], orientation);
          doc.addImage(img, "JPEG", 0, 0, wPt, hPt);
        }
        canvas.width = 0;
        canvas.height = 0;
        page.cleanup();
        setPageDone(i);
      }
      if (!doc) throw new Error("No pages found in this PDF.");

      const blob: Blob = doc.output("blob");
      const url = URL.createObjectURL(blob);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputUrl(url);
      setOutputBytes(blob.size);
      const base = fileName.replace(/\.pdf$/i, "") || "document";
      setOutputName(`${base}-compressed.pdf`);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't compress that PDF. Try another file."
      );
    }
  }, [preset, fileName, outputUrl]);

  const savings =
    status === "done" && inputBytes > 0
      ? Math.round((1 - outputBytes / inputBytes) * 100)
      : 0;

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
          or <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>click to choose</span> • max 100 MB, 100 pages
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          style={{ display: "none" }}
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
      </div>

      {inputBytes > 0 && (
        <p style={{ marginTop: "1rem", fontSize: "0.92rem", opacity: 0.8 }}>
          Original: <strong>{formatMB(inputBytes)}</strong>
          {pageTotal > 0 && <> • {pageTotal} pages</>}
        </p>
      )}

      <fieldset style={{ border: "none", marginTop: "1.5rem" }}>
        <legend style={{ fontWeight: 800, marginBottom: "0.75rem" }}>
          Compression level
        </legend>
        <div className="preset-row" role="radiogroup" aria-label="Compression level">
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <label
              key={key}
              className={`preset${preset === key ? " active" : ""}`}
            >
              <input
                type="radio"
                name="preset"
                value={key}
                checked={preset === key}
                onChange={() => setPreset(key)}
                style={{ accentColor: "var(--primary-color)" }}
              />
              <span>
                <strong>{PRESETS[key].label}</strong>
                <small>{PRESETS[key].hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
        <button
          className="btn btn-primary"
          onClick={() => void compress()}
          disabled={!fileRef.current || status === "working"}
          style={{ opacity: !fileRef.current || status === "working" ? 0.6 : 1 }}
        >
          {status === "working"
            ? `Compressing ${pageDone}/${pageTotal || "…"}…`
            : "Compress PDF — free"}
        </button>
        {status === "done" && outputUrl && (
          <a className="btn btn-secondary" href={outputUrl} download={outputName}>
            Download {formatMB(outputBytes)}
          </a>
        )}
      </div>

      {status === "working" && pageTotal > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <div className="progress" role="progressbar" aria-valuenow={pageDone} aria-valuemin={0} aria-valuemax={pageTotal}>
            <div
              className="progress-bar"
              style={{ width: `${Math.round((pageDone / pageTotal) * 100)}%` }}
            />
          </div>
          <p style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.4rem" }}>
            Page {pageDone} of {pageTotal}… keep this tab open.
          </p>
        </div>
      )}

      {status === "done" && (
        <div className="result-card">
          <h3 style={{ marginBottom: "0.4rem" }}>Done — your PDF is smaller</h3>
          <p>
            <strong>{formatMB(inputBytes)}</strong> →{" "}
            <strong>{formatMB(outputBytes)}</strong>
            {savings > 0 ? (
              <> • <strong style={{ color: "var(--primary-color)" }}>{savings}% smaller</strong></>
            ) : (
              <> • already well optimized — try “Strong compression”</>
            )}
          </p>
          <p style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
            Tip: scanned PDFs shrink the most. Need to sign it next? Open it in SimpleSign on iPhone.
          </p>
        </div>
      )}

      {status === "error" && error && (
        <p role="alert" style={{ marginTop: "1rem", color: "#dc2626", fontWeight: 600 }}>
          {error}
        </p>
      )}

      <p style={{ marginTop: "1.5rem", fontSize: "0.82rem", opacity: 0.65 }}>
        100% private — processing happens in your browser, files never leave your device.
        Best for scanned/image PDFs; pages are re-saved as optimized images so selectable text becomes part of the image.
      </p>
    </div>
  );
}
