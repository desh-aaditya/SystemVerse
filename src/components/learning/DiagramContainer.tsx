import { useEffect, useId, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  RotateCcw,
  Workflow,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Diagram } from '../../data/lessons/types';
import { useTheme } from '../../hooks/useTheme';
import { Badge } from '../common/Badge';

export interface DiagramContainerProps {
  diagram: Diagram;
}

const MIN_ZOOM = 0.65;
const MAX_ZOOM = 2.0;
const ZOOM_STEP = 0.15;

export function DiagramContainer({ diagram }: DiagramContainerProps) {
  const { theme } = useTheme();
  const uniqueId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    async function renderMermaid() {
      try {
        const mermaidModule = await import('mermaid');
        const mermaid = mermaidModule.default;
        const isDark = theme === 'dark';

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
          themeVariables: isDark
            ? {
                background: '#192538',
                primaryColor: '#202f43',
                primaryTextColor: '#f1f5fc',
                primaryBorderColor: '#6c9bff',
                secondaryColor: '#192538',
                secondaryTextColor: '#f1f5fc',
                secondaryBorderColor: '#36d5df',
                tertiaryColor: '#101827',
                tertiaryTextColor: '#f1f5fc',
                lineColor: '#6c9bff',
                textColor: '#f1f5fc',
                noteBkgColor: '#202f43',
                noteTextColor: '#f1f5fc',
                noteBorderColor: '#2b3a50',
                actorBkg: '#202f43',
                actorBorder: '#6c9bff',
                actorTextColor: '#f1f5fc',
                signalColor: '#9baac0',
                signalTextColor: '#f1f5fc',
                clusterBkg: '#101827',
                clusterBorder: '#2b3a50',
              }
            : {
                background: '#ffffff',
                primaryColor: '#edf1f7',
                primaryTextColor: '#17243a',
                primaryBorderColor: '#356ae6',
                secondaryColor: '#f4f6fa',
                secondaryTextColor: '#17243a',
                secondaryBorderColor: '#16b8c4',
                tertiaryColor: '#ffffff',
                tertiaryTextColor: '#17243a',
                lineColor: '#356ae6',
                textColor: '#17243a',
                noteBkgColor: '#edf1f7',
                noteTextColor: '#17243a',
                noteBorderColor: '#dce3ed',
                actorBkg: '#edf1f7',
                actorBorder: '#356ae6',
                actorTextColor: '#17243a',
                signalColor: '#65738a',
                signalTextColor: '#17243a',
                clusterBkg: '#f4f6fa',
                clusterBorder: '#c5d0df',
              },
        });

        const renderId = `sv-diag-${uniqueId}-${isDark ? 'd' : 'l'}`;
        const { svg } = await mermaid.render(renderId, diagram.mermaid);

        if (!cancelled) {
          setSvgMarkup(svg);
          setIsLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to render diagram.');
          setIsLoading(false);
        }
      }
    }

    renderMermaid();
    return () => {
      cancelled = true;
    };
  }, [diagram.mermaid, theme, uniqueId]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const resetZoom = () => setZoom(1);

  const controls = (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={zoomOut}
        aria-label="Zoom out diagram"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-bp-border bg-bp-surface text-bp-muted transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
      >
        <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span className="min-w-[44px] text-center font-mono text-[10px] text-bp-muted">
        {Math.round(zoom * 100)}%
      </span>
      <button
        type="button"
        onClick={zoomIn}
        aria-label="Zoom in diagram"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-bp-border bg-bp-surface text-bp-muted transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
      >
        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={resetZoom}
        aria-label="Reset diagram zoom"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-bp-border bg-bp-surface text-bp-muted transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
      >
        <RotateCcw className="h-3 w-3" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-label={expanded ? 'Close expanded diagram' : 'Expand diagram'}
        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-bp-border bg-bp-surface text-bp-muted transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
      >
        {expanded ? (
          <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );

  const canvas = (
    <div className="overflow-auto bp-dot-bg p-4 sm:p-6">
      {isLoading ? (
        <div className="flex min-h-[160px] items-center justify-center font-mono text-xs text-bp-muted">
          Rendering diagram…
        </div>
      ) : error ? (
        <div className="space-y-2 rounded-xl border border-bp-border bg-bp-surface p-4 text-xs text-bp-muted">
          <p className="font-semibold text-bp-error">Diagram preview unavailable</p>
          <p>{error}</p>
          <pre className="overflow-x-auto rounded-lg bg-bp-surface-secondary p-3 font-mono text-[11px] text-bp-text">
            {diagram.mermaid}
          </pre>
        </div>
      ) : (
        <div
          className="mx-auto flex justify-center transition-transform duration-150 origin-top"
          style={{ transform: `scale(${zoom})` }}
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      )}
    </div>
  );

  return (
    <>
      <figure className="overflow-hidden rounded-2xl border border-bp-border bg-bp-surface shadow-bp-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bp-border bg-bp-surface-secondary/75 px-4 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <Workflow className="h-4 w-4 shrink-0 text-bp-secondary" aria-hidden="true" />
            <span className="truncate text-xs font-semibold text-bp-text">
              {diagram.title}
            </span>
            <Badge variant="outline" className="hidden sm:inline-flex text-[10px]">
              {diagram.kind}
            </Badge>
          </div>
          {controls}
        </div>

        {canvas}

        <figcaption className="border-t border-bp-border bg-bp-surface px-4 py-2.5 text-xs text-bp-muted">
          {diagram.caption}
        </figcaption>
      </figure>

      {/* Fullscreen Expand Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Expanded diagram: ${diagram.title}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-bp-bg/85 p-4 backdrop-blur-sm"
          onClick={() => setExpanded(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-bp-border bg-bp-surface shadow-bp-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bp-border bg-bp-surface-secondary px-5 py-3">
              <div className="flex items-center gap-2">
                <Workflow className="h-4 w-4 text-bp-secondary" aria-hidden="true" />
                <span className="text-sm font-semibold text-bp-text">{diagram.title}</span>
              </div>
              {controls}
            </div>
            <div className="flex-1 overflow-auto">{canvas}</div>
            <div className="border-t border-bp-border bg-bp-surface px-5 py-3 text-xs text-bp-muted">
              {diagram.caption} · Press <kbd className="rounded border border-bp-border bg-bp-surface-secondary px-1.5 py-0.5 font-mono text-[10px]">Esc</kbd> to close.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
