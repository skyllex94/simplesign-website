"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";

const MAX_FILES = 20;
const MAX_FILE_BYTES = 100 * 1024 * 1024; // 100 MB each
const MAX_TOTAL_PAGES = 500;

function formatMB(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

type Item = {
  id: number;
  name: string;
  bytes: number;
  pages: number;
  buf: ArrayBuffer;
};

export default function MergePdfTool() {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [merging, setMerging] = useState(false);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputBytes, setOutputBytes] = useState(0);
  const [outputName, setOutputName] = useState("merged.pdf");
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const idRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const outUrlRef = useRef("");
  const itemsRef = useRef<Item[]>([]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      if (outUrlRef.current) URL.revokeObjectURL(outUrlRef.current);
    };
  }, []);

  const clearOutput = () => {
    if (outUrlRef.current) URL.revokeObjectURL(outUrlRef.current);
    outUrlRef.current = "";
    setOutputUrl("");
    setOutputBytes(0);
  };

  const addFiles = useCallback(async (files: FileList | File[] | null | undefined) => {
    if (!files || files.length === 0) return;
    setError("");
    const list = [...files];
    if (itemsRef.current.length + list.length > MAX_FILES) {
      setError(`You can merge up to ${MAX_FILES} PDFs at once — adding the first fitting ones.`);
    }
    const room = Math.max(0, MAX_FILES - itemsRef.current.length);
    const queue = list.slice(0, room);
    if (queue.length === 0) return;
    setBusy(true);
    try {
      const fresh: Item[] = [];
      for (const file of queue) {
        if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
          setError(`"${file.name}" is not a PDF — skipped.`);
          continue;
        }
        if (file.size === 0 || file.size > MAX_FILE_BYTES) {
          setError(`"${file.name}" must be between 1 B and 100 MB — skipped.`);
          continue;
        }
        const buf = await file.arrayBuffer();
        if (new TextDecoder().decode(buf.slice(0, 5)) !== "%PDF-") {
          setError(`"${file.name}" doesn't look like a valid PDF — skipped.`);
          continue;
        }
        let pages = 0;
        try {
          const doc = await PDFDocument.load(buf.slice(0), { ignoreEncryption: true });
          pages = doc.getPageCount();
        } catch {
          setError(`Couldn't read "${file.name}" (password-protected?) — skipped.`);
          continue;
        }
        fresh.push({ id: ++idRef.current, name: file.name, bytes: file.size, pages, buf });
      }
      if (fresh.length > 0) {
        clearOutput();
        const currentTotal = itemsRef.current.reduce((s, it) => s + it.pages, 0);
        const freshTotal = fresh.reduce((s, it) => s + it.pages, 0);
        if (currentTotal + freshTotal > MAX_TOTAL_PAGES) {
          setError(
            `That would be ${currentTotal + freshTotal} pages — the free tool supports up to ${MAX_TOTAL_PAGES} total pages.`
          );
          return;
        }
        setItems((prev) => [...prev, ...fresh]);
      }
    } finally {
      setBusy(false);
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      void addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  const move = (id: number, dir: -1 | 1) => {
    clearOutput();
    setItems((prev) => {
      const i = prev.findIndex((it) => it.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  const removeItem = (id: number) => {
    clearOutput();
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const merge = async () => {
    if (items.length < 2) {
      setError("Add at least 2 PDFs to merge.");
      return;
    }
    setMerging(true);
    setError("");
    try {
      const out = await PDFDocument.create();
      for (const it of items) {
        const src = await PDFDocument.load(it.buf.slice(0));
        const idx = Array.from({ length: src.getPageCount() }, (_, i) => i);
        const pages = await out.copyPages(src, idx);
        pages.forEach((p) => out.addPage(p));
      }
      const bytes = await out.save();
      const blob = new Blob([bytes as unknown as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      if (outUrlRef.current) URL.revokeObjectURL(outUrlRef.current);
      outUrlRef.current = url;
      setOutputUrl(url);
      setOutputBytes(blob.size);
      const first = items[0].name.replace(/\.pdf$/i, "");
      setOutputName(`${first}-merged-${items.length}-files.pdf`);
    } catch {
      setError("Couldn't merge those PDFs. Try again.");
    } finally {
      setMerging(false);
    }
  };

  const totalPages = items.reduce((s, it) => s + it.pages, 0);
  const totalBytes = items.reduce((s, it) => s + it.bytes, 0);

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
        aria-label="Drop PDFs here or click to choose files"
      >
        <div style={{ fontSize: "2rem" }} aria-hidden="true">⇪</div>
        <p style={{ fontWeight: 800, fontSize: "1.1rem" }}>
          {items.length === 0 ? "Drop your PDFs here" : `Add more PDFs (${items.length}/${MAX_FILES})`}
        </p>
        <p style={{ opacity: 0.7, fontSize: "0.92rem" }}>
          or <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>click to choose</span> • up to {MAX_FILES} files, 100 MB each
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          style={{ display: "none" }}
          onChange={(e) => {
            void addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {items.length > 0 && (
        <p style={{ marginTop: "1rem", fontSize: "0.92rem", opacity: 0.8 }}>
          <strong>{items.length} files</strong> • <strong>{totalPages} pages</strong> • {formatMB(totalBytes)}
          {" "}— merged top to bottom
        </p>
      )}

      {items.length > 0 && (
        <ol className="merge-list">
          {items.map((it, i) => (
            <li key={it.id} className="merge-item">
              <span className="merge-order" aria-hidden="true">{i + 1}</span>
              <span className="merge-info">
                <strong>{it.name}</strong>
                <small>{it.pages} pages • {formatMB(it.bytes)}</small>
              </span>
              <span className="merge-actions">
                <button type="button" onClick={() => move(it.id, -1)} disabled={i === 0} aria-label={`Move ${it.name} up`}>↑</button>
                <button type="button" onClick={() => move(it.id, 1)} disabled={i === items.length - 1} aria-label={`Move ${it.name} down`}>↓</button>
                <button type="button" onClick={() => removeItem(it.id)} aria-label={`Remove ${it.name}`}>✕</button>
              </span>
            </li>
          ))}
        </ol>
      )}

      {busy && <p style={{ marginTop: "0.75rem", fontSize: "0.9rem", opacity: 0.75 }}>Reading files…</p>}

      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
        <button
          className="btn btn-primary"
          onClick={() => void merge()}
          disabled={items.length < 2 || merging}
          style={{ opacity: items.length < 2 || merging ? 0.6 : 1 }}
        >
          {merging ? "Merging…" : `Merge ${items.length} PDFs — free`}
        </button>
        {outputUrl && (
          <a className="btn btn-secondary" href={outputUrl} download={outputName}>
            Download {formatMB(outputBytes)}
          </a>
        )}
        {items.length > 0 && (
          <button
            className="btn btn-secondary"
            onClick={() => {
              clearOutput();
              setItems([]);
              setError("");
            }}
          >
            Clear all
          </button>
        )}
      </div>

      {error && (
        <p role="alert" style={{ marginTop: "1rem", color: "#dc2626", fontWeight: 600 }}>
          {error}
        </p>
      )}

      <p style={{ marginTop: "1.5rem", fontSize: "0.82rem", opacity: 0.65 }}>
        100% private — merging happens in your browser, files never leave your device.
        Pages are combined losslessly in the order shown, so text stays selectable and quality is unchanged.
      </p>
    </div>
  );
}
