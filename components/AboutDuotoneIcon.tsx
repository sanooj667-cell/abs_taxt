import type { ReactNode } from "react";
import type { AboutValueIconKey } from "@/lib/about";

type AboutIconKey = AboutValueIconKey | "mission" | "vision";

const navy = "#10263D";
const cyan = "#00ACCD";

const artwork: Record<AboutIconKey, ReactNode> = {
  mission: (
    <>
      <path d="M41 25a18 18 0 1 1-19-18 18 18 0 0 1 9 2.2" />
      <path d="M34.4 25A11.4 11.4 0 1 1 23 13.6c1.9 0 3.7.5 5.3 1.3" stroke={cyan} />
      <circle cx="23" cy="25" r="4.9" stroke={cyan} />
      <path d="m23 25 14-15" stroke={cyan} strokeWidth="2.3" />
      <path d="m33 7 8-5-.1 5L46 7l-7 7-5-.2L33 7Z" fill={cyan} fillOpacity="0.15" />
    </>
  ),
  vision: (
    <>
      <path d="M3 28C10.5 19.3 17.5 15 24 15s13.5 4.3 21 13c-7.5 8.7-14.5 13-21 13S10.5 36.7 3 28Z" />
      <circle cx="24" cy="28" r="9" stroke={cyan} />
      <circle cx="24" cy="28" r="4.5" fill={cyan} stroke="none" />
      <path d="M24 8V3m-11 9-3-5m25 5 3-5" />
    </>
  ),
  integrity: (
    <>
      <path d="M24 5 8.5 11.2v10.8c0 10.1 6.6 18.6 15.5 21 8.9-2.4 15.5-10.9 15.5-21V11.2L24 5Z" />
      <path d="m17.5 24 4.3 4.3 8.7-8.8" stroke={cyan} strokeWidth="2.3" />
    </>
  ),
  excellence: (
    <>
      <path d="M24 4 5 18l19 26 19-26L24 4Z" />
      <path d="m24 4-8.5 14L24 44l8.5-26L24 4ZM5 18h38" stroke={cyan} />
    </>
  ),
  commitment: (
    <>
      <circle cx="16.5" cy="13" r="7" />
      <circle cx="34" cy="15" r="5.7" stroke={cyan} />
      <path d="M3.5 40v-4.5c0-7 5.8-12.5 13-12.5s13 5.5 13 12.5V40" />
      <path d="M34 25c6.5 0 10.5 4.5 10.5 10.5V40" stroke={cyan} />
    </>
  ),
  growth: (
    <>
      <path d="M7 40h34" />
      <rect x="10" y="30" width="5.5" height="10" rx="1" />
      <rect x="18.5" y="24" width="5.5" height="16" rx="1" />
      <rect x="27" y="18" width="5.5" height="22" rx="1" />
      <rect x="35.5" y="12" width="5.5" height="28" rx="1" stroke={cyan} />
      <path d="m10 21 11-7 6 2.5L38 8m-6.5 0H38v6.5" stroke={cyan} strokeWidth="2.2" />
    </>
  ),
};

export default function AboutDuotoneIcon({
  icon,
  className = "size-12",
}: {
  icon: AboutIconKey;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke={navy}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`block shrink-0 ${className}`}
    >
      {artwork[icon]}
    </svg>
  );
}
