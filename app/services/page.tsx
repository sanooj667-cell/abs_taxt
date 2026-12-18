import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { audiences } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "Services | ABS TAX INNOVATIONS",
  description: "Accounting and tax solutions for business owners, individuals, families, startups, and SMEs.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-svh bg-[#F7FAFF] text-brand-navy">
      <header className="bg-brand-navy text-white">
        <div className="mx-auto max-w-4xl px-6 py-10 sm:px-8 sm:py-14">
          <Link
            className="inline-flex min-h-11 items-center gap-2.5 rounded-sm text-sm font-bold hover:text-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
            href="/#services"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to homepage
          </Link>
          <h1 className="mt-5 text-[clamp(2.5rem,6vw,4rem)] leading-[1.06] font-extrabold tracking-[-0.05em]">
            Our services
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-200 sm:text-lg">
            Different needs. Different goals. Financial advice built around you.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-4xl gap-4 px-6 py-10 sm:px-8 sm:py-14">
        {audiences.map(({ id, title, description }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            className="scroll-mt-6 rounded-2xl border border-[#D9E5EF] p-6 target:border-brand-cyan sm:p-8"
          >
            <h2 id={`${id}-title`} className="text-xl font-extrabold tracking-tight sm:text-2xl">
              {title}
            </h2>
            <p className="mt-2 leading-relaxed text-[#64748B]">{description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
