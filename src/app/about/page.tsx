import type { Metadata } from "next";
import About from "@/components/About";
import ContactTeaser from "@/components/ContactTeaser";

export const metadata: Metadata = {
  title: "About | Terrence",
  description:
    "I came up through databases rather than design. Co-founder and CTO at AZAP, and the developer behind Box 55, Highend Escapes and St. Peter's Agro.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <About />
      <ContactTeaser />
    </>
  );
}
