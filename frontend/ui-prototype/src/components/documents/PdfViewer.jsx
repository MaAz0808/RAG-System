import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const pdfOptions = {
  isEvalSupported: false,
};

export default function PdfViewer({ file }) {
  const containerRef = useRef(null);

  const [totalPages, setTotalPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(600);

  useEffect(() => {
    const container = containerRef.current;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  function handleDocumentLoad({ numPages }) {
    setTotalPages(numPages);
    setPageNumber(1);
  }

  function previousPage() {
    setPageNumber((previous) =>
      Math.max(1, previous - 1)
    );
  }

  function nextPage() {
    setPageNumber((previous) =>
      Math.min(totalPages, previous + 1)
    );
  }

  function zoomIn() {
    setZoom((previous) =>
      Math.min(2, previous + 0.25)
    );
  }

  function zoomOut() {
    setZoom((previous) =>
      Math.max(0.5, previous - 0.25)
    );
  }

  const pageWidth =
    Math.min(Math.max(containerWidth - 32, 100), 850) * zoom;

  const buttonStyle =
    "rounded-lg border border-[var(--workspace-border)] p-2 hover:bg-[var(--workspace-hover)] disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex h-full min-h-0 flex-col">

      {/* PDF toolbar */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-3">

        <div className="flex items-center gap-2">

          <button
            type="button"
            title="Previous page"
            aria-label="Previous page"
            disabled={pageNumber <= 1}
            onClick={previousPage}
            className={buttonStyle}
          >
            <ChevronLeft size={19} />
          </button>

          <span className="whitespace-nowrap px-2 text-sm font-medium">
            {totalPages
              ? `Page ${pageNumber} of ${totalPages}`
              : "Loading PDF..."}
          </span>

          <button
            type="button"
            title="Next page"
            aria-label="Next page"
            disabled={!totalPages || pageNumber >= totalPages}
            onClick={nextPage}
            className={buttonStyle}
          >
            <ChevronRight size={19} />
          </button>

        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            title="Zoom out"
            aria-label="Zoom out"
            disabled={zoom <= 0.5}
            onClick={zoomOut}
            className={buttonStyle}
          >
            <ZoomOut size={18} />
          </button>

          <span className="min-w-12 text-center text-sm">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            title="Zoom in"
            aria-label="Zoom in"
            disabled={zoom >= 2}
            onClick={zoomIn}
            className={buttonStyle}
          >
            <ZoomIn size={18} />
          </button>

          <button
            type="button"
            title="Reset zoom"
            aria-label="Reset zoom"
            onClick={() => setZoom(1)}
            className={buttonStyle}
          >
            <RotateCcw size={17} />
          </button>

        </div>

      </div>

      {/* PDF rendering area */}

      <div
        ref={containerRef}
        className="min-h-0 flex-1 overflow-auto bg-[var(--workspace-hover)]"
      >

        <div className="flex min-w-full w-max justify-center p-4">

          <Document
            file={file}
            options={pdfOptions}
            onLoadSuccess={handleDocumentLoad}
            loading={
              <div className="flex items-center gap-3 p-10">
                <LoaderCircle
                  size={24}
                  className="animate-spin text-[var(--workspace-accent)]"
                />
                Loading PDF...
              </div>
            }
            error={
              <p className="p-10 text-sm text-red-500">
                Unable to open this PDF.
                The file may be damaged or unsupported.
              </p>
            }
          >

            {totalPages > 0 && (
              <Page
                pageNumber={pageNumber}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="shadow-lg"
              />
            )}

          </Document>
        </div>
      </div>
    </div>
  );
}