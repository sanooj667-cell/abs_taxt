import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import TaxInsights from "@/components/TaxInsights";

export const metadata: Metadata = {
  title: "Tax Insights | ABS TAX INNOVATIONS",
  description: "Knowledge for better decisions. Insights on tax planning, bookkeeping and business finance.",
};

export default function TaxInsightsPage() {
  return (
    <main className="min-h-svh bg-[#F7FAFF] text-brand-navy">
      <div className="px-5 pt-6 sm:px-8 lg:px-[clamp(2rem,4vw,4rem)]">
        <div className="mx-auto max-w-[78rem]">
          <Link
            href="/#tax-insights"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-sm text-sm font-bold hover:text-[#007B94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Home
          </Link>
        </div>
      </div>
      <TaxInsights standalone />
    </main>
  );
}
