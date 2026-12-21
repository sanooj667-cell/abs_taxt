import { services } from "@/lib/services";

export const limits = { name: 100, email: 254, phone: 30, service: 80, message: 3000 };

export type Enquiry = Record<keyof typeof limits, string>;

export function validateEnquiry(data: unknown): Enquiry | null {
  if (!data || typeof data !== "object") return null;
  const fields = data as Record<string, unknown>;
  const clean = (key: keyof Enquiry) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const enquiry = { name: clean("name"), email: clean("email"), phone: clean("phone"), service: clean("service"), message: clean("message") };

  if ((Object.keys(limits) as (keyof Enquiry)[]).some((key) => enquiry[key].length > limits[key])) return null;
  if (!enquiry.name || !enquiry.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) return null;
  if (!/^[+\d(). -]+$/.test(enquiry.phone) || !/^\d{7,15}$/.test(enquiry.phone.replace(/\D/g, ""))) return null;
  if (enquiry.service !== "other" && !services.some(({ slug }) => slug === enquiry.service)) return null;

  return enquiry;
}
