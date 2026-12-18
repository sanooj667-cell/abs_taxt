import type { Metadata } from "next";
import CompanyIntro from "@/components/CompanyIntro";

export const metadata: Metadata = {
  title: "About Us | ABS TAX INNOVATIONS",
  description: "Get to know ABS Tax Innovations and our approach to accounting, tax, and business advisory.",
};

export default function AboutPage() {
  return (
    <main className="min-h-svh bg-[#F7FAFF]">
      <CompanyIntro standalone />
    </main>
  );
}
