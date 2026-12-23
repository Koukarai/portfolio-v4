import type { Metadata } from "next";
import ContactTeaser from "@/components/ContactTeaser";
import Work from "@/components/Work";

export const metadata: Metadata = {
  title: "Work | Terrence",
  description:
    "Projects I've built, including Box 55, AZAP, Seven Lugard, The Iron League and JO Properties. Product design, frontend, and the systems underneath.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Work />
      <ContactTeaser />
    </>
  );
}
