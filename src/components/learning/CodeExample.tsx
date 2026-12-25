import { useMemo, useState, type ReactNode } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import type { CodeExample as CodeExampleData } from '../../data/lessons/types';

export interface CodeExampleProps {
  example: CodeExampleData;
}

const KEYWORD_SET = new Set([
  'interface',
  'type',
  'const',
  'let',
  'var',
  'export',
  'function',
  'async',
  'await',
  'return',
  'if',
  'else',
  'for',
  'of',
  'new',
  'import',
  'from',
  'true',
  'false',
  'null',
  'number',
  'string',
  'boolean',
  'Promise',
  'Map',
  'SELECT',
  'FROM',
  'WHERE',
  'INSERT',
  'UPDATE',
]);

function highlightLine(line: string, lineKey: string): ReactNode {
  const trimmed = line.trimStart();

  // Full-line comments
  if (trimmed.startsWith('//') || trimmed.startsWith('#')) {
    return <span className="text-bp-muted italic">{line}</span>;
  }

  // Split trailing inline comment if present (outside URLs)
  let codePart = line;
  let commentPart = '';
  const commentIdx = line.indexOf(' //');
  if (commentIdx !== -1) {
    codePart = line.slice(0, commentIdx);
    commentPart = line.slice(commentIdx);
  } else {
    const hashIdx = line.indexOf(' #');
    if (hashIdx !== -1) {
      codePart = line.slice(0, hashIdx);
      commentPart = line.slice(hashIdx);
    }
  }

  // Tokenize strings, numbers, identifiers, and punctuation cleanly
  const tokens = codePart.split(/('[^']*'|`[^`]*`|"[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:[._]\d+)?\b)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        const key = `${lineKey}-${i}`;
        if (
          (tok.startsWith("'") && tok.endsWith("'")) ||
          (tok.startsWith('"') && tok.endsWith('"')) ||
          (tok.startsWith('`') && tok.endsWith('`'))
        ) {
          return (
            <span key={key} className="text-bp-success">
              {tok}
            </span>
          );
        }
        if (/^\d+(?:[._]\d+)?$/.test(tok)) {
          return (
            <span key={key} className="text-bp-highlight">
              {tok}
            </span>
          );
        }
        if (KEYWORD_SET.has(tok)) {
          return (
            <span key={key} className="text-bp-primary font-medium">
              {tok}
            </span>
          );
        }
        return <span key={key}>{tok}</span>;
      })}
      {commentPart && <span className="text-bp-muted italic">{commentPart}</span>}
    </>
  );
}

export function CodeExample({ example }: CodeExampleProps) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => example.code.split('\n'), [example.code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy via temporary textarea
      const area = document.createElement('textarea');
      area.value = example.code;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(area);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-bp-border bg-bp-surface shadow-bp-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bp-border bg-bp-surface-secondary/75 px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <FileCode2 className="h-4 w-4 shrink-0 text-bp-primary" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-bp-text">{example.title}</p>
            {example.filename && (
              <p className="font-mono text-[10px] text-bp-muted">{example.filename}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="rounded-md border border-bp-border bg-bp-surface px-2 py-0.5 font-mono text-[10px] uppercase text-bp-muted">
            {example.language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Code copied' : 'Copy code snippet'}
            className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-bp-border bg-bp-surface px-2.5 font-mono text-[11px] font-medium text-bp-text transition-colors hover:border-bp-primary hover:text-bp-primary cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-bp-success" aria-hidden="true" />
                <span className="text-bp-success">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {example.description && (
        <p className="border-b border-bp-border bg-bp-surface px-4 py-2.5 text-xs text-bp-muted">
          {example.description}
        </p>
      )}

      <div className="overflow-x-auto bg-bp-surface-secondary/35 p-4">
        <pre className="m-0 font-mono text-[12.5px] leading-6 text-bp-text">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="table-row">
                <span
                  aria-hidden="true"
                  className="table-cell select-none pr-4 text-right text-[11px] text-bp-muted/60"
                >
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">
                  {highlightLine(line, `${example.id}-${idx}`)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
