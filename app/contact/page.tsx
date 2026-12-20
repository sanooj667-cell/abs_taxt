import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ContactDetails from "@/components/ContactDetails";

export const metadata: Metadata = {
  title: "Contact | ABS TAX INNOVATIONS",
  description: "Get in touch with ABS Tax Innovations for accounting, taxation and business advisory.",
};

export default function ContactPage() {
  return (
    <main className="bg-brand-navy px-6 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-brand-cyan">
          <ArrowLeft aria-hidden="true" size={18} /> Back to homepage
        </Link>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">Contact Us</h1>
        <p className="mt-4 mb-8 text-lg text-[#B9C9D9]">Expert guidance. Confident decisions.</p>
        <ContactDetails />
      </div>
    </main>
  );
}
