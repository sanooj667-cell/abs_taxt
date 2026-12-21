import type { ReactNode } from "react";

const drawings = {
  phone: <><path d="m7 4 4 4-2 3a14 14 0 0 0 4 4l3-2 4 4-2 3C12 22 2 12 4 6z" fill="var(--icon-tint)" /><path d="M14 4a7 7 0 0 1 6 6m-6-3a4 4 0 0 1 3 3" stroke="var(--cyan)" /></>,
  message: <><path d="M3 5h18v12H10l-5 4v-4H3z" fill="var(--icon-tint)" /><path d="M7 9h10M7 13h7" stroke="var(--cyan)" /></>,
  email: <><rect x="2.5" y="5" width="19" height="14" rx="2" fill="var(--icon-tint)" /><path d="m3.5 6 8.5 7 8.5-7" stroke="var(--cyan)" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" fill="var(--icon-tint)" /><circle cx="12" cy="10" r="2.5" stroke="var(--cyan)" /></>,
  clock: <><circle cx="12" cy="12" r="9" fill="var(--icon-tint)" /><path d="M12 7v5l3 2" stroke="var(--cyan)" /></>,
  person: <><circle cx="12" cy="7.5" r="3.5" fill="var(--icon-tint)" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" stroke="var(--cyan)" /></>,
  file: <><path d="M6 3h8l4 4v14H6z" fill="var(--icon-tint)" /><path d="M14 3v5h4M9 12h6m-6 4h6" stroke="var(--cyan)" /></>,
  video: <><rect x="2.5" y="5" width="13" height="14" rx="2" fill="var(--icon-tint)" /><path d="m16 10 5-3v10l-5-3" stroke="var(--cyan)" /></>,
  question: <><circle cx="12" cy="12" r="9" fill="var(--icon-tint)" /><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2m0 3h.01" stroke="var(--cyan)" /></>,
} satisfies Record<string, ReactNode>;

export type ContactIconName = keyof typeof drawings;

export default function ContactIcon({ name, size = 34 }: { name: ContactIconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{drawings[name]}</svg>;
}
