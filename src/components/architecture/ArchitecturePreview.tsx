import { useState } from 'react';
import {
  Cloud,
  Cpu,
  Database,
  Globe,
  Laptop,
  Network,
  Zap,
  ArrowRight,
} from 'lucide-react';
import type { ArchitectureNodeSpec } from '../../types';
import { cn } from '../../utils/cn';

const architectureNodes: ArchitectureNodeSpec[] = [
  {
    id: 'client',
    label: 'Client',
    shortLabel: 'Client',
    role: 'Edge Request Origin',
    protocol: 'HTTPS / WSS',
    latency: '0 ms (local)',
    summary:
      'Web browsers, mobile apps, and API consumers initiate requests and render responses while handling retries and local state.',
    keyMetrics: ['TLS 1.3', 'HTTP/3', 'Retry backoff'],
    x: 90,
    y: 86,
    accent: 'primary',
  },
  {
    id: 'dns',
    label: 'DNS',
    shortLabel: 'DNS',
    role: 'Name Resolution',
    protocol: 'UDP / DoH :53',
    latency: '5–25 ms',
    summary:
      'Translates human-readable hostnames into the nearest healthy IP address using Anycast routing, geo-lookup, and TTL caching.',
    keyMetrics: ['Geo-routing', 'TTL caching', 'Failover'],
    x: 270,
    y: 86,
    accent: 'secondary',
  },
  {
    id: 'cdn',
    label: 'CDN',
    shortLabel: 'CDN',
    role: 'Global Edge Cache',
    protocol: 'HTTPS Anycast',
    latency: '8–20 ms',
    summary:
      'Serves static assets and cacheable API responses from PoPs close to users, slashing origin bandwidth and absorbing traffic spikes.',
    keyMetrics: ['Edge cache hit', 'DDoS shield', 'Compression'],
    x: 450,
    y: 86,
    accent: 'secondary',
  },
  {
    id: 'lb',
    label: 'Load Balancer',
    shortLabel: 'Load Balancer',
    role: 'Traffic Distributor',
    protocol: 'L4 / L7 Proxy',
    latency: '1–4 ms',
    summary:
      'Terminates TLS, performs active health checks, and balances incoming requests across healthy application server instances.',
    keyMetrics: ['Health checks', 'Least-conn', 'TLS termination'],
    x: 630,
    y: 86,
    accent: 'primary',
  },
  {
    id: 'app',
    label: 'Application Server',
    shortLabel: 'App Server',
    role: 'Stateless Compute Tier',
    protocol: 'REST / gRPC',
    latency: '12–45 ms',
    summary:
      'Executes business logic, enforces auth and validation, orchestrates cache lookups, and scales horizontally behind the load balancer.',
    keyMetrics: ['Stateless', 'Autoscaling', 'Idempotency'],
    x: 540,
    y: 230,
    accent: 'highlight',
  },
  {
    id: 'cache',
    label: 'Cache',
    shortLabel: 'Cache',
    role: 'In-Memory Read Layer',
    protocol: 'RESP / Memcache',
    latency: '0.5–2 ms',
    summary:
      'Stores hot query results, sessions, and rate-limit counters in RAM to deliver sub-millisecond reads and shield the primary database.',
    keyMetrics: ['Cache-aside', 'TTL eviction', 'Hit ratio >90%'],
    x: 340,
    y: 230,
    accent: 'success',
  },
  {
    id: 'db',
    label: 'Database',
    shortLabel: 'Database',
    role: 'Durable Primary Store',
    protocol: 'SQL / Wire TCP',
    latency: '4–18 ms',
    summary:
      'Persists authoritative system state with ACID transactions, indexes, replication for durability, and sharding for write scale.',
    keyMetrics: ['ACID / WAL', 'Read replicas', 'B-tree index'],
    x: 140,
    y: 230,
    accent: 'primary',
  },
];

const connections: Array<{
  from: string;
  to: string;
  d: string;
  label?: string;
  lx?: number;
  ly?: number;
  dashed?: boolean;
}> = [
  { from: 'client', to: 'dns', d: 'M 146 86 L 214 86', label: '1. resolve', lx: 180, ly: 74 },
  { from: 'dns', to: 'cdn', d: 'M 326 86 L 394 86', label: '2. route', lx: 360, ly: 74 },
  { from: 'cdn', to: 'lb', d: 'M 506 86 L 574 86', label: '3. miss', lx: 540, ly: 74 },
  {
    from: 'lb',
    to: 'app',
    d: 'M 630 124 C 630 162, 540 156, 540 192',
    label: '4. forward',
    lx: 636,
    ly: 168,
  },
  { from: 'app', to: 'cache', d: 'M 484 230 L 396 230', label: '5. lookup', lx: 440, ly: 218 },
  { from: 'cache', to: 'db', d: 'M 284 230 L 196 230', label: '6. read/write', lx: 240, ly: 218 },
];

const accentStroke: Record<ArchitectureNodeSpec['accent'], string> = {
  primary: 'var(--bp-accent-primary)',
  secondary: 'var(--bp-accent-secondary)',
  highlight: 'var(--bp-highlight)',
  success: 'var(--bp-success)',
};

const accentPill: Record<ArchitectureNodeSpec['accent'], string> = {
  primary: 'bg-bp-primary-soft text-bp-primary border-bp-primary/25',
  secondary: 'bg-bp-secondary-soft text-bp-secondary border-bp-secondary/30',
  highlight: 'bg-bp-highlight-soft text-bp-highlight border-bp-highlight/30',
  success: 'bg-bp-success-soft text-bp-success border-bp-success/30',
};

function NodeGlyph({ id, color }: { id: string; color: string }) {
  const props = { width: 20, height: 20, strokeWidth: 1.8, color };
  switch (id) {
    case 'client':
      return <Laptop {...props} />;
    case 'dns':
      return <Globe {...props} />;
    case 'cdn':
      return <Cloud {...props} />;
    case 'lb':
      return <Network {...props} />;
    case 'app':
      return <Cpu {...props} />;
    case 'cache':
      return <Zap {...props} />;
    default:
      return <Database {...props} />;
  }
}

export function ArchitecturePreview() {
  const [selectedId, setSelectedId] = useState<string>('app');
  const activeNode =
    architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[0];

  return (
    <div className="rounded-2xl border border-bp-border bg-bp-surface shadow-bp-lg overflow-hidden">
      {/* Window chrome / schematic header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bp-border bg-bp-surface-secondary/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-bp-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-bp-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-bp-border-strong" />
          </div>
          <span className="ml-2 font-mono text-[11px] font-medium text-bp-muted">
            blueprint://web-request-lifecycle.sys
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-bp-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-bp-success/30 bg-bp-success-soft px-2 py-0.5 text-bp-success">
            <span className="h-1.5 w-1.5 rounded-full bg-bp-success" aria-hidden="true" />
            INTERACTIVE
          </span>
          <span className="hidden sm:inline">Click any node to inspect</span>
        </div>
      </div>

      {/* SVG Diagram Canvas */}
      <div className="relative bp-dot-bg px-3 py-4 sm:px-5 sm:py-5">
        <svg
          viewBox="0 0 720 306"
          role="img"
          aria-label="Interactive web request architecture diagram from Client to DNS, CDN, Load Balancer, Application Server, Cache, and Database"
          className="h-auto w-full select-none"
        >
          <defs>
            <marker
              id="bp-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 2 L 8 5 L 1 8"
                fill="none"
                stroke="var(--bp-accent-primary)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="bp-arrow-active"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 2 L 8 5 L 1 8"
                fill="none"
                stroke="var(--bp-accent-secondary)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Subtle blueprint tier labels */}
          <text
            x="24"
            y="28"
            fill="var(--bp-text-secondary)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            opacity="0.7"
          >
            EDGE &amp; ROUTING TIER
          </text>
          <line
            x1="24"
            y1="156"
            x2="696"
            y2="156"
            stroke="var(--bp-border)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <text
            x="24"
            y="174"
            fill="var(--bp-text-secondary)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            opacity="0.7"
          >
            COMPUTE &amp; DATA TIER
          </text>

          {/* Return path annotation line */}
          <path
            d="M 140 268 C 140 292, 90 292, 90 126"
            fill="none"
            stroke="var(--bp-border-strong)"
            strokeWidth="1"
            strokeDasharray="3 5"
            opacity="0.75"
          />
          <text
            x="164"
            y="292"
            fill="var(--bp-text-secondary)"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            opacity="0.75"
          >
            HTTP response path (cached / durable data)
          </text>

          {/* Connecting edges */}
          {connections.map((conn) => {
            const isActive = conn.from === selectedId || conn.to === selectedId;
            return (
              <g key={`${conn.from}-${conn.to}`}>
                <path
                  d={conn.d}
                  fill="none"
                  stroke={isActive ? 'var(--bp-accent-secondary)' : 'var(--bp-border-strong)'}
                  strokeWidth={isActive ? 2 : 1.5}
                  strokeOpacity={isActive ? 0.5 : 0.7}
                />
                <path
                  d={conn.d}
                  fill="none"
                  stroke={isActive ? 'var(--bp-accent-secondary)' : 'var(--bp-accent-primary)'}
                  strokeWidth={isActive ? 2 : 1.5}
                  className="bp-flow-line"
                  markerEnd={isActive ? 'url(#bp-arrow-active)' : 'url(#bp-arrow)'}
                />
                {conn.label && conn.lx !== undefined && conn.ly !== undefined && (
                  <text
                    x={conn.lx}
                    y={conn.ly}
                    textAnchor="middle"
                    fill={isActive ? 'var(--bp-text-primary)' : 'var(--bp-text-secondary)'}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={isActive ? '600' : '400'}
                  >
                    {conn.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Interactive Architecture Nodes */}
          {architectureNodes.map((node, idx) => {
            const isSelected = node.id === selectedId;
            const accentColor = accentStroke[node.accent];
            const nodeWidth = 112;
            const nodeHeight = 72;
            const left = node.x - nodeWidth / 2;
            const top = node.y - nodeHeight / 2;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${node.label}: ${node.role}. Latency ${node.latency}`}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                {/* Selection ring */}
                {isSelected && (
                  <rect
                    x={left - 4}
                    y={top - 4}
                    width={nodeWidth + 8}
                    height={nodeHeight + 8}
                    rx="15"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="1.5"
                    strokeOpacity="0.45"
                  />
                )}

                {/* Card body */}
                <rect
                  x={left}
                  y={top}
                  width={nodeWidth}
                  height={nodeHeight}
                  rx="12"
                  fill="var(--bp-surface)"
                  stroke={isSelected ? accentColor : 'var(--bp-border-strong)'}
                  strokeWidth={isSelected ? 2 : 1.25}
                />

                {/* Top index badge */}
                <text
                  x={left + 10}
                  y={top + 16}
                  fill="var(--bp-text-secondary)"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  0{idx + 1}
                </text>

                {/* Status dot */}
                <circle
                  cx={left + nodeWidth - 12}
                  cy={top + 13}
                  r="3"
                  fill={isSelected ? accentColor : 'var(--bp-border-strong)'}
                />

                {/* Icon centered via foreignObject */}
                <foreignObject x={node.x - 10} y={top + 18} width="20" height="20">
                  <div className="flex h-5 w-5 items-center justify-center">
                    <NodeGlyph id={node.id} color={accentColor} />
                  </div>
                </foreignObject>

                {/* Node label */}
                <text
                  x={node.x}
                  y={top + 56}
                  textAnchor="middle"
                  fill="var(--bp-text-primary)"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {node.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Node Inspector */}
      <div className="border-t border-bp-border bg-bp-surface px-5 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider',
                  accentPill[activeNode.accent]
                )}
              >
                {activeNode.label}
              </span>
              <span className="font-mono text-xs text-bp-muted">{activeNode.role}</span>
            </div>
            <p className="text-xs sm:text-[13px] leading-relaxed text-bp-muted">
              {activeNode.summary}
            </p>
          </div>

          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="text-bp-muted">{activeNode.protocol}</span>
              <span className="rounded-md border border-bp-border bg-bp-surface-secondary px-2 py-0.5 text-bp-text font-medium">
                {activeNode.latency}
              </span>
            </div>
            <div className="hidden sm:flex flex-wrap justify-end gap-1.5">
              {activeNode.keyMetrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-md bg-bp-surface-secondary px-2 py-0.5 font-mono text-[10px] text-bp-muted"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/quick linear request path strip */}
        <div className="mt-3 flex flex-wrap items-center gap-1 border-t border-bp-border pt-3">
          {architectureNodes.map((node, index) => (
            <div key={node.id} className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  'rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer',
                  node.id === selectedId
                    ? 'bg-bp-primary text-bp-on-primary font-medium'
                    : 'text-bp-muted hover:bg-bp-surface-secondary hover:text-bp-text'
                )}
              >
                {node.shortLabel}
              </button>
              {index < architectureNodes.length - 1 && (
                <ArrowRight className="h-2.5 w-2.5 text-bp-border-strong" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
