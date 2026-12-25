import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import type {
  CodeExample as CodeExampleData,
  Diagram,
  LessonSection as LessonSectionData,
  LessonSectionBlock,
} from '../../data/lessons/types';
import { cn } from '../../utils/cn';
import { CodeExample } from './CodeExample';
import { DiagramContainer } from './DiagramContainer';

export interface LessonSectionProps {
  section: LessonSectionData;
  diagrams: Diagram[];
  codeExamples: CodeExampleData[];
}

function renderCallout(block: LessonSectionBlock, key: number) {
  const tone = block.tone ?? 'info';
  const config = {
    info: {
      box: 'border-bp-primary/25 bg-bp-primary-soft/60',
      icon: Info,
      iconTone: 'text-bp-primary',
    },
    tip: {
      box: 'border-bp-success/30 bg-bp-success-soft/65',
      icon: Lightbulb,
      iconTone: 'text-bp-success',
    },
    warning: {
      box: 'border-bp-highlight/35 bg-bp-highlight-soft/65',
      icon: AlertTriangle,
      iconTone: 'text-bp-highlight',
    },
    example: {
      box: 'border-bp-secondary/30 bg-bp-secondary-soft/60',
      icon: Sparkles,
      iconTone: 'text-bp-secondary',
    },
  }[tone];

  const Icon = config.icon;

  return (
    <div key={key} className={cn('rounded-xl border p-4 space-y-1.5', config.box)}>
      <div className="flex items-center gap-2">
        <Icon className={cn('h-4 w-4 shrink-0', config.iconTone)} aria-hidden="true" />
        {block.title && (
          <p className="text-xs font-semibold uppercase tracking-wide text-bp-text">
            {block.title}
          </p>
        )}
      </div>
      <p className="text-sm leading-relaxed text-bp-text">{block.text}</p>
    </div>
  );
}

export function LessonSection({
  section,
  diagrams,
  codeExamples,
}: LessonSectionProps) {
  const [expanded, setExpanded] = useState(section.defaultExpanded ?? true);

  const sectionDiagrams = (section.diagramIds ?? [])
    .map((id) => diagrams.find((d) => d.id === id))
    .filter((d): d is Diagram => Boolean(d));

  const sectionCode = (section.codeExampleIds ?? [])
    .map((id) => codeExamples.find((c) => c.id === id))
    .filter((c): c is CodeExampleData => Boolean(c));

  return (
    <section
      id={`section-${section.id}`}
      className="scroll-mt-6 rounded-2xl border border-bp-border bg-bp-surface shadow-bp-sm overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-bp-surface-secondary/45 sm:px-6 cursor-pointer"
      >
        <div className="space-y-1 min-w-0">
          <h2 className="text-lg font-bold tracking-tight text-bp-text sm:text-[19px]">
            {section.title}
          </h2>
          {section.summary && (
            <p className="text-xs leading-relaxed text-bp-muted sm:text-[13px]">
              {section.summary}
            </p>
          )}
        </div>
        <ChevronDown
          className={cn(
            'mt-1 h-4 w-4 shrink-0 text-bp-muted transition-transform duration-150',
            expanded && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="space-y-5 border-t border-bp-border px-5 py-5 sm:px-6 sm:py-6">
          {section.blocks.map((block, idx) => {
            switch (block.type) {
              case 'paragraph':
                return (
                  <p
                    key={idx}
                    className="text-[15px] leading-[1.72] text-bp-text/95"
                  >
                    {block.text}
                  </p>
                );

              case 'subheading':
                return (
                  <h3
                    key={idx}
                    className="pt-2 text-base font-semibold tracking-tight text-bp-text"
                  >
                    {block.text}
                  </h3>
                );

              case 'list':
                return (
                  <ul key={idx} className="space-y-2.5 pl-1">
                    {block.items?.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-bp-text/90"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bp-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );

              case 'ordered-list':
                return (
                  <ol key={idx} className="space-y-2.5">
                    {block.items?.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-[14.5px] leading-relaxed text-bp-text/90"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-bp-border bg-bp-surface-secondary font-mono text-[10px] font-semibold text-bp-primary">
                          {i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                );

              case 'callout':
                return renderCallout(block, idx);

              case 'formula':
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-bp-border bg-bp-surface-secondary/60 px-5 py-4 space-y-1.5"
                  >
                    <code className="block overflow-x-auto font-mono text-sm font-semibold text-bp-primary sm:text-[15px]">
                      {block.formula}
                    </code>
                    {block.formulaNote && (
                      <p className="text-xs leading-relaxed text-bp-muted">
                        {block.formulaNote}
                      </p>
                    )}
                  </div>
                );

              case 'table':
                if (!block.table) return null;
                return (
                  <div
                    key={idx}
                    className="overflow-x-auto rounded-xl border border-bp-border"
                  >
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      {block.table.caption && (
                        <caption className="border-b border-bp-border bg-bp-surface-secondary/60 px-4 py-2 text-left font-mono text-[11px] font-semibold uppercase tracking-wider text-bp-muted">
                          {block.table.caption}
                        </caption>
                      )}
                      <thead className="bg-bp-surface-secondary/45">
                        <tr>
                          {block.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="border-b border-bp-border px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-bp-text"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bp-border bg-bp-surface">
                        {block.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="transition-colors hover:bg-bp-surface-secondary/30"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={cn(
                                  'px-4 py-2.5 align-top text-[13.5px] leading-relaxed',
                                  cIdx === 0
                                    ? 'font-medium text-bp-text'
                                    : 'text-bp-muted'
                                )}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );

              default:
                return null;
            }
          })}

          {sectionDiagrams.map((diagram) => (
            <DiagramContainer key={diagram.id} diagram={diagram} />
          ))}

          {sectionCode.map((example) => (
            <CodeExample key={example.id} example={example} />
          ))}
        </div>
      )}
    </section>
  );
}
