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
const segments = [0.36, 0.22, 0.11, 0.04];
const team: RelayAgent[] = [
  { id: 'scout', name: 'Scout', task: 'Research', color: '#46bfa6' },
  { id: 'studio', name: 'Studio', task: 'Design', color: '#a689ff' },
  { id: 'forge', name: 'Forge', task: 'Engineering', color: '#fc995c' }
];

function Mark({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
      {index % 3 === 0 ? (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x="10.65" y="1" width="2.7" height="7.9" rx="1.35" transform={`rotate(${i * 36} 12 12)`} />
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
          { strokeDashoffset: String(0.08 + len), opacity: 0 },
          { strokeDashoffset: String(len - 0.31), opacity: 1, offset: 0.26 },
          { strokeDashoffset: String(len - 0.94), opacity: 1, offset: 0.72 },
          { strokeDashoffset: String(len - 1.42), opacity: 0 }
        ],
        { duration: ms, easing: 'cubic-bezier(.36,0,.26,1)' }
      );
    });
    const spin = hub.current?.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(90deg)' }], {
      duration: ms * 0.84,
      easing: 'cubic-bezier(.2,.82,.22,1)'
    });
    const arrival = target.current.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.9)', offset: 0.28 },
        { transform: 'scale(1.09)', offset: 0.58 },
        { transform: 'scale(1)' }
      ],
      { delay: ms * 0.5, duration: ms * 0.63 }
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
  const wire = (i: number) => {
    const y = i * step + height / 2;
    return `M0 ${total / 2} C68 ${total / 2} 52 ${y} 120 ${y}`;
  };
  const d = selected ? wire(agents.indexOf(selected)) : '';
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
      <div data-relay-logo className="relative grid shrink-0 place-items-center w-[clamp(3.5rem,22cqw,12rem)] text-[color:var(--ar-tint)] sm:w-[clamp(4.5rem,26cqw,13rem)]">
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
              <path key={angle} d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z" transform={`rotate(${angle} 14 14)`} />
            ))}
          </svg>
        )}
        {label && (
          <span className="absolute top-[calc(100%+8px)] text-[12px] leading-[16px] font-medium max-w-full truncate text-[color:var(--ar-mute)]">
            {label}
          </span>
        )}
      </div>
      <svg
        className="block min-w-0 flex-1"
        viewBox={`0 0 120 ${total}`}
        style={{ height: total }}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {agents.map((a, i) => (
          <path
            key={a.id}
            data-relay-wire
            d={wire(i)}
            stroke="#D0DCE7"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {selected && (
          <g stroke="var(--ar-tint)" strokeWidth="1.6" strokeLinecap="round">
            <path d={d} opacity=".82" vectorEffect="non-scaling-stroke" />
            <g ref={pulse}>
              {segments.map((len, i) => (
                <path
                  key={len}
                  d={d}
                  pathLength="1"
                  stroke={i === 3 ? 'white' : undefined}
                  strokeOpacity={i === 3 ? 0.9 : 0.34 + i * 0.25}
                  strokeWidth={4 - i * 0.62}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset=".45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        )}
      </svg>
      <div className="grid min-w-0 flex-[0_0_68%] sm:flex-[0_0_54%]" style={{ gap }}>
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
              data-relay-service
              tabIndex={active || (selected?.disabled && available[0] === a) ? 0 : -1}
              disabled={disabled || a.disabled}
              className="group flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-[#D8E4EE] bg-[var(--ar-card)] px-2 text-start text-inherit outline-offset-3 [-webkit-tap-highlight-color:transparent] enabled:hover:border-[#A7D9E4] enabled:hover:bg-[#F0FAFC] aria-checked:border-[#9BDCE7] aria-checked:bg-[#E3F6FA] aria-checked:hover:bg-[#E3F6FA] focus-visible:outline-2 focus-visible:outline-brand-navy disabled:cursor-default disabled:opacity-50 motion-safe:transition-colors motion-safe:duration-200 sm:gap-3 sm:px-3"
              style={{ ...styleFor(a), height }}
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
                className="grid size-8 shrink-0 place-items-center text-[color:var(--ar-tint)] sm:size-10"
                ref={active ? target : undefined}
                aria-hidden="true"
              >
                {a.icon ?? <Mark index={i} />}
              </span>
              <span className="min-w-0 break-words text-xs leading-snug font-bold sm:text-sm">
                {a.name}
                {showTasks && a.task && (
                  <span className="block truncate text-[12px] font-normal leading-[16px] text-[color:var(--ar-mute)] tracking-[-.01em] mt-px">
                    {a.task}
                  </span>
                )}
              </span>
              <span
                className="ms-auto hidden size-1.5 shrink-0 scale-[.4] rounded-full bg-[var(--ar-tint)] opacity-0 group-aria-checked:scale-100 group-aria-checked:opacity-100 motion-safe:transition-[opacity,scale] motion-safe:duration-200 sm:block"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
