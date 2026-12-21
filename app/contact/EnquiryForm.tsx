"use client";

import { ArrowUpRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import { limits, validateEnquiry } from "./enquiryData";
import styles from "./contact.module.css";

export function EnquiryForm({ initialService = "", ready }: { initialService?: string; ready: boolean }) {
  const [status, setStatus] = useState<{ state: "idle" | "pending" | "success" | "error"; message: string }>({ state: "idle", message: "" });


  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || status.state === "pending") return;

    const form = event.currentTarget;
    const data = validateEnquiry(Object.fromEntries(new FormData(form)));
    if (!data) {
      setStatus({ state: "error", message: "Check your details. The phone number should contain 7 to 15 digits." });
      return;
    }

    setStatus({ state: "pending", message: "Sending your enquiry..." });
    try {
      const response = await fetch("/contact/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || result.accepted !== true) {
        setStatus({ state: "error", message: result.error ?? "We couldn't send your enquiry. Please try again." });
        return;
      }
      form.reset();
      setStatus({ state: "success", message: "Thank you. Your enquiry has been received." });
    } catch {
      setStatus({ state: "error", message: "We couldn't send your enquiry. Please try again." });
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} aria-labelledby="enquiry-title">
      <h2 className="inner-section-heading" id="enquiry-title">Send us an enquiry.</h2>
      <fieldset disabled={status.state === "pending"} className={styles.fields}>
        <label>Full Name<input name="name" autoComplete="name" maxLength={limits.name} required /></label>
        <label>Email Address<input name="email" type="email" autoComplete="email" maxLength={limits.email} required /></label>
        <label>Phone Number<input name="phone" type="tel" autoComplete="tel" maxLength={limits.phone} required /></label>
        <label>Select Service
          <select name="service" defaultValue={initialService} required>
            <option value="" disabled>Choose a service</option>
            {services.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
            <option value="other">Something else</option>
          </select>
        </label>
        <label className={styles.message}>Your Message<textarea name="message" rows={4} maxLength={limits.message} required /></label>
      </fieldset>
      {!ready && <p className={styles.formNote}>Online enquiry delivery is unavailable.</p>}
      <button className={styles.button} type="submit" disabled={!ready || status.state === "pending"}>
        {status.state === "pending" ? "Sending..." : "Send Enquiry"} <ArrowUpRight aria-hidden="true" size={17} />
      </button>
      <p className={`${styles.formStatus} ${status.state === "error" ? styles.error : ""}`} role="status">{status.message}</p>
    </form>
  );
}

export default function SelectedEnquiryForm({ ready }: { ready: boolean }) {
  const selection = useSearchParams().get("service");
  const service = services.find(({ slug }) => slug === selection)?.slug ?? "";
  return <EnquiryForm key={service} initialService={service} ready={ready} />;
}
