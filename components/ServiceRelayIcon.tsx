import type { ReactNode } from "react";
import type { ServiceIconKey } from "@/lib/services";
import styles from "./ServiceRelayIcon.module.css";

const navy = "#10263D";
const cyan = "#00ACCD";

const artwork = {
  accounting: (
    <>
      <rect x="10" y="5" width="28" height="38" rx="5" />
      <rect x="15" y="10" width="18" height="9" rx="2" fill={cyan} fillOpacity="0.16" stroke={cyan} />
      <path d="M28 14.5h2" stroke={cyan} />
      <g fill={navy} stroke="none">
        <rect x="15" y="24" width="4" height="4" rx="1.2" />
        <rect x="22" y="24" width="4" height="4" rx="1.2" />
        <rect x="29" y="24" width="4" height="4" rx="1.2" />
        <rect x="15" y="31" width="4" height="4" rx="1.2" />
        <rect x="22" y="31" width="4" height="4" rx="1.2" />
        <rect x="15" y="37" width="11" height="2" rx="1" />
      </g>
      <rect className={styles.calculatorKey} x="29" y="31" width="4" height="8" rx="1.3" fill={cyan} stroke="none" />
    </>
  ),
  taxation: (
    <>
      <path d="M28 5H12a4 4 0 0 0-4 4v30a4 4 0 0 0 4 4h21a4 4 0 0 0 4-4V14Z" />
      <path d="M28 5v6a3 3 0 0 0 3 3h6" fill={cyan} fillOpacity="0.16" />
      <path d="M15 14h7" stroke={cyan} strokeWidth="2.5" />
      <path d="M15 22h15m-15 6h10m-10 6h8" />
      <circle cx="35" cy="35" r="9" fill="#F7FAFF" stroke={cyan} />
      <circle cx="35" cy="35" r="6.7" fill={cyan} fillOpacity="0.14" stroke="none" />
      <path className={styles.taxCheck} d="m31.5 35 2.5 2.5 4.5-5" pathLength="1" stroke={cyan} strokeWidth="2.5" />
    </>
  ),
  advisory: (
    <>
      <path d="M7 7v33h35" />
      <g fill={cyan} fillOpacity="0.15" stroke={navy}>
        <rect className={styles.graphBar} x="12" y="29" width="7" height="11" rx="1.5" />
        <rect className={styles.graphBar} x="23" y="23" width="7" height="17" rx="1.5" />
        <rect className={styles.graphBar} x="34" y="16" width="7" height="24" rx="1.5" fill={cyan} fillOpacity="0.32" stroke={cyan} />
      </g>
      <path
        className={styles.graphArrow}
        d="m11 22 10-8 7 2 12-10m-8 0h8v8"
        pathLength="1"
        stroke={cyan}
        strokeWidth="2.5"
      />
    </>
  ),
  payroll: (
    <>
      <rect x="9" y="8" width="34" height="23" rx="4" fill={cyan} fillOpacity="0.13" stroke={cyan} />
      <g className={styles.banknote}>
        <rect x="5" y="15" width="38" height="25" rx="4" fill="#F7FAFF" />
        <path d="M12 21h5m14 13h5M12 34h3m18-13h3" stroke={cyan} />
        <circle cx="24" cy="27.5" r="7" fill={cyan} fillOpacity="0.17" stroke={cyan} />
        <path d="M24 23.8v7.4m2.4-5.6h-3.2a1.3 1.3 0 0 0 0 2.6h1.6a1.3 1.3 0 0 1 0 2.6h-3.2" strokeWidth="1.55" />
      </g>
    </>
  ),
  registration: (
    <>
      <path d="M5 41h38" />
      <path d="M8 41V22a3 3 0 0 1 3-3h5m16-6h5a3 3 0 0 1 3 3v25" fill={cyan} fillOpacity="0.13" />
      <g className={styles.building}>
        <path d="M16 41V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v33" fill="#F7FAFF" />
        <g className={styles.windows} stroke="none" fill={cyan}>
          <rect x="20" y="10" width="3" height="5" rx="1" />
          <rect x="25" y="10" width="3" height="5" rx="1" />
          <rect x="20" y="18" width="3" height="5" rx="1" />
          <rect x="25" y="18" width="3" height="5" rx="1" />
          <rect x="20" y="26" width="3" height="5" rx="1" />
          <rect x="25" y="26" width="3" height="5" rx="1" />
        </g>
        <path d="M21 41v-6h6v6" fill={cyan} fillOpacity="0.18" />
      </g>
      <path d="M12 25v3m0 5v3m24-17v3m0 5v3m0 5v3" stroke={cyan} />
    </>
  ),
  audit: (
    <>
      <rect x="9" y="9" width="29" height="34" rx="4" />
      <rect x="17" y="5" width="13" height="9" rx="3" fill={cyan} fillOpacity="0.20" stroke={cyan} />
      <path d="M22 20h9m-9 7h9m-9 7h4" />
      <path d="m15 19 1.5 1.5 2.5-3m-4 10 1.5 1.5 2.5-3" stroke={cyan} strokeWidth="1.6" />
      <circle cx="16.5" cy="34" r="1.5" stroke={cyan} strokeWidth="1.6" />
      <circle cx="35" cy="35" r="9" fill="#F7FAFF" stroke={cyan} />
      <circle cx="35" cy="35" r="6.7" fill={cyan} fillOpacity="0.14" stroke="none" />
      <path className={styles.auditCheck} d="m31.2 35 2.6 2.6 4.8-5.2" pathLength="1" stroke={cyan} strokeWidth="2.5" />
    </>
  ),
} satisfies Record<ServiceIconKey, ReactNode>;

type ServiceRelayIconProps = {
  icon: ServiceIconKey;
  active?: boolean;
  className?: string;
};

export default function ServiceRelayIcon({ icon, active = false, className = "" }: ServiceRelayIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`${styles.icon} ${className}`}
      data-active={active}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke={navy}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {artwork[icon]}
    </svg>
  );
}
