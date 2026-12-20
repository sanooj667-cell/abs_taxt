'use client';
// Adapted from React Bits AgentRelay by David Haz (MIT + Commons Clause).
// https://www.reactbits.dev/micro/agent-relay
import { useState, useRef, useEffect, type ReactNode, type CSSProperties } from 'react';

export type RelayAgent = {
  id: string;
  name: string;
  task?: string;
  color?: string;
  icon?: ReactNode;
  disabled?: boolean;
};

export interface AgentRelayProps {
  agents?: RelayAgent[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label?: string;
  width?: number | string;
  spacing?: number;
  duration?: number;
  showTasks?: boolean;
  colored?: boolean;
  disabled?: boolean;
  className?: string;
  hubIcon?: ReactNode;
  rowHeight?: number;
  ariaLabel?: string;
  controls?: string;
  animateSignal?: boolean;
}

const segments = [0.32, 0.18, 0.09, 0.002, 0.002];
const SVG_WIDTH = 480;

// Interior crests and troughs, expressed as fractions of the wire area.
const waveProfiles: readonly (readonly (readonly [number, number])[])[] = [
  [[0.30, 0.14], [0.53, 0.28], [0.85, 0.035]],
  [[0.43, 0.21], [0.66, 0.33], [0.88, 0.19]],
  [[0.23, 0.36], [0.60, 0.70], [0.93, 0.405]],
  [[0.29, 0.65], [0.59, 0.36], [0.81, 0.49], [0.90, 0.55]],
  [[0.23, 0.78], [0.51, 0.52], [0.84, 0.81], [0.98, 0.76]],
  [[0.35, 0.91], [0.57, 0.75], [0.85, 0.98], [0.99, 0.93]],
];

const team: RelayAgent[] = [
  { id: 'scout', name: 'Scout', task: 'Research', color: '#46bfa6' },
  { id: 'studio', name: 'Studio', task: 'Design', color: '#a689ff' },
  { id: 'forge', name: 'Forge', task: 'Engineering', color: '#fc995c' },
];

function Mark({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
      {index % 3 === 0 ? (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x="10.65"
              y="1"
              width="2.7"
              height="7.9"
              rx="1.35"
              transform={`rotate(${i * 36} 12 12)`}
            />
          ))}
        </>
      ) : index % 3 === 1 ? (
        <path d="M12 12A10 10 0 0 1 2 2h10zm0 0a10 10 0 0 1 10-10v10zm0 0a10 10 0 0 1 10 10H12zm0 0A10 10 0 0 1 2 22V12z" />
      ) : (
        <path d="m1 18 7-13h4l-7 13zm6 0 7-13h4l-7 13zm6 0 5.2-9.6L23 18z" />
      )}
    </svg>
  );
}

export default function AgentRelay({
  agents = team,
  value,
  defaultValue,
  onChange,
  label = 'Router',
  width = 356,
  spacing = 12,
  duration = 720,
  showTasks = true,
  colored = true,
  disabled = false,
  className = '',
  hubIcon,
  rowHeight,
  ariaLabel = 'Assign to agent',
  controls,
  animateSignal = true,
}: AgentRelayProps) {
  const [local, setLocal] = useState(defaultValue ?? agents.find(a => !a.disabled)?.id);
  const available = agents.filter(a => !a.disabled);
  const selected = agents.find(a => a.id === (value ?? local)) ?? available[0];
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const pulse = useRef<SVGGElement>(null);
  const hub = useRef<SVGSVGElement>(null);
  const target = useRef<HTMLSpanElement>(null);
  const speed = useRef(duration);

  useEffect(() => {
    speed.current = duration;
  }, [duration]);

  useEffect(() => {
    if (
      !animateSignal ||
      !pulse.current ||
      !target.current ||
      !speed.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;

    const ms = Math.max(100, speed.current);
    const trail = Array.from(pulse.current.children).map((path, i) => {
      const len = segments[i];
      return path.animate(
        [
          { strokeDashoffset: String(len), opacity: 0 },
          { strokeDashoffset: String(len - 0.12), opacity: 1, offset: 0.12 },
          { strokeDashoffset: String(len - 0.92), opacity: 1, offset: 0.88 },
          { strokeDashoffset: String(len - 1), opacity: 0 },
        ],
        { duration: ms, easing: 'cubic-bezier(.36,0,.26,1)' },
      );
    });

    const spin = hub.current?.animate(
      [{ transform: 'rotate(0deg)' }, { transform: 'rotate(90deg)' }],
      {
        duration: ms * 0.84,
        easing: 'cubic-bezier(.2,.82,.22,1)',
      },
    );

    const arrival = target.current.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.9)', offset: 0.28 },
        { transform: 'scale(1.09)', offset: 0.58 },
        { transform: 'scale(1)' },
      ],
      { delay: ms * 0.84, duration: ms * 0.63 },
    );

    return () => [...trail, spin, arrival].forEach(a => a?.cancel());
  }, [selected?.id, animateSignal]);

  if (!agents.length) return null;

  const choose = (agent: RelayAgent) => {
    if (disabled || agent.disabled || selected?.id === agent.id) return;
    if (value === undefined) setLocal(agent.id);
    onChange?.(agent.id);
  };

  const gap = Math.max(0, spacing);
  const height = rowHeight ?? (showTasks ? 56 : 46);
  const step = height + gap;
  const total = agents.length * step - gap;
  const mid = total / 2 + (agents.length > 1 ? height * 0.12 : 0);

  const wire = (i: number) => {
    const y = i * step + height / 2;
    const profile = waveProfiles[i] ?? [[0.4, y / total], [0.7, (y + mid) / (2 * total)]];
    let previousX = 0;
    let previousY = mid;
    let path = `M0 ${mid}`;

    for (const [fractionX, fractionY] of [...profile, [1, y / total]]) {
      const x = fractionX * SVG_WIDTH;
      const nextY = fractionY * total;
      const handle = (x - previousX) * 0.44;
      path += ` C${previousX + handle} ${previousY} ${x - handle} ${nextY} ${x} ${nextY}`;
      previousX = x;
      previousY = nextY;
    }

    return path;
  };

  const selectedIndex = selected ? agents.indexOf(selected) : -1;
  const d = selectedIndex >= 0 ? wire(selectedIndex) : '';
  const styleFor = (a?: RelayAgent) =>
    ({ '--ar-tint': colored && a?.color ? a.color : 'var(--ar-fg)' }) as CSSProperties;

  return (
    <div
      className={`[--ar-card:#fff] [--ar-fg:#10263D] [--ar-mute:#64748B] relative flex min-w-0 max-w-full items-center text-[color:var(--ar-fg)] [container-type:inline-size] ${className}`}
      style={{ width, gap: 0, ...styleFor(selected) }}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled}
    >
      <div
        data-relay-logo
        className="relative mr-2 grid w-[18%] shrink-0 place-items-center text-[color:var(--ar-tint)] sm:mr-3 sm:w-[16%]"
      >
        {hubIcon ?? (
          <svg
            viewBox="0 0 28 28"
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            ref={hub}
            aria-hidden="true"
          >
            {[0, 90, 180, 270].map(angle => (
              <path
                key={angle}
                d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z"
                transform={`rotate(${angle} 14 14)`}
              />
            ))}
          </svg>
        )}
        {label && (
          <span className="absolute top-[calc(100%+8px)] max-w-full truncate text-[12px] leading-[16px] font-medium text-[color:var(--ar-mute)]">
            {label}
          </span>
        )}
      </div>

      <svg
        data-relay-connections
        className="block w-0 min-w-0 flex-1 overflow-visible"
        viewBox={`0 0 ${SVG_WIDTH} ${total}`}
        style={{ height: `calc(var(--ar-row-height, ${height}px) * ${agents.length} + ${gap * (agents.length - 1)}px)` }}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {agents.map((a, i) => (
          <path
            key={a.id}
            data-relay-wire
            d={wire(i)}
            stroke={a.id === selected?.id ? 'var(--ar-tint)' : '#B6CADF'}
            className="motion-safe:transition-[stroke] motion-safe:duration-300"
            strokeWidth="1.7"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {selected && (
          <g stroke="var(--ar-tint)" strokeWidth="1.9" strokeLinecap="round">
            <g ref={pulse}>
              {segments.map((len, i) => (
                <path
                  key={`${len}-${i}`}
                  d={d}
                  pathLength="1"
                  stroke={i >= 3 ? 'var(--ar-tint)' : undefined}
                  strokeOpacity={i === 4 ? 1 : i === 3 ? 0.28 : 0.28 + i * 0.22}
                  strokeWidth={i === 4 ? 7.5 : i === 3 ? 15 : 3.8 - i * 0.7}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset=".45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        )}
        <circle cx="0" cy={mid} r="3.5" fill="var(--ar-tint)" />
      </svg>

      <div data-relay-list className="grid min-w-0 flex-[0_0_63%] sm:flex-[0_0_40%] lg:flex-[0_0_37%]" style={{ gap }}>
        {agents.map((a, i) => {
          const active = selected?.id === a.id;
          return (
            <button
              type="button"
              ref={node => {
                refs.current[i] = node;
              }}
              key={a.id}
              role="radio"
              aria-checked={active}
              aria-controls={controls}
              id={a.id}
              data-relay-service
              tabIndex={active || (selected?.disabled && available[0] === a) ? 0 : -1}
              disabled={disabled || a.disabled}
              className="group flex min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-[#D8E4EE] bg-[var(--ar-card)] px-2.5 text-start text-inherit outline-offset-3 [-webkit-tap-highlight-color:transparent] enabled:hover:border-[#9FD9E6] enabled:hover:bg-[#F3FBFE] aria-checked:border-[#7BD6E8] aria-checked:bg-[#DFF4FB] aria-checked:hover:bg-[#DFF4FB] focus-visible:outline-2 focus-visible:outline-brand-navy disabled:cursor-default disabled:opacity-50 motion-safe:transition-colors motion-safe:duration-300 sm:gap-3.5 sm:px-4 lg:gap-[clamp(1rem,2vw,2rem)] lg:px-[clamp(1rem,1.8vw,2rem)]"
              style={{ ...styleFor(a), height: `var(--ar-row-height, ${height}px)` }}
              onClick={() => choose(a)}
              onKeyDown={e => {
                const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
                if (!keys.includes(e.key)) return;
                e.preventDefault();

                const delta = keys.indexOf(e.key) < 2 ? 1 : -1;
                const next =
                  e.key === 'Home'
                    ? available[0]
                    : e.key === 'End'
                      ? available[available.length - 1]
                      : available[(available.indexOf(a) + delta + available.length) % available.length];
                if (!next) return;
                refs.current[agents.indexOf(next)]?.focus();
                choose(next);
              }}
            >
              <span
                className="grid size-7 shrink-0 place-items-center text-[color:var(--ar-tint)] motion-safe:transition-colors motion-safe:duration-300 sm:size-9 lg:size-[clamp(2.5rem,3.1vw,3.25rem)]"
                data-relay-icon
                ref={active ? target : undefined}
                aria-hidden="true"
              >
                {a.icon ?? <Mark index={i} />}
              </span>
              <span data-relay-name className="min-w-0 break-words text-xs leading-snug font-bold sm:text-[clamp(0.9375rem,1.5vw,1.5rem)]">
                {a.name}
                {showTasks && a.task && (
                  <span className="mt-px block truncate text-[12px] leading-[16px] font-normal tracking-[-.01em] text-[color:var(--ar-mute)]">
                    {a.task}
                  </span>
                )}
              </span>
              <span
                data-relay-indicator
                className="ms-auto hidden size-2 shrink-0 scale-[.4] rounded-full bg-[var(--ar-tint)] opacity-0 group-aria-checked:scale-100 group-aria-checked:opacity-100 motion-safe:transition-[opacity,scale] motion-safe:duration-300 sm:block lg:size-3"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
