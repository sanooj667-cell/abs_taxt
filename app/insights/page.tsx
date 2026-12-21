import type { Metadata } from "next";
import InsightsGrid from "./InsightsGrid";

export const metadata: Metadata = {
  title: "Tax Insights | ABS TAX INNOVATIONS",
  description: "Practical perspectives on taxation, accounting, business finance and compliance.",
};

export default function InsightsPage() {
  return <InsightsGrid />;
}
