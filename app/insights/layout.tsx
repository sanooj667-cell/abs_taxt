import Navbar from "@/components/Navbar";
import ContactCTA from "@/components/ContactCTA";
import "../inner-page.css";

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="inner-page">
        {children}
        <ContactCTA />
      </main>
    </>
  );
}
