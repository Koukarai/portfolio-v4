import type { Metadata } from "next";
import ContactTeaser from "@/components/ContactTeaser";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services | Terrence",
  description:
    "Business websites, online booking and ordering, dashboards, mobile apps, and rebuilds of sites stuck with an old developer. How it works and what to expect.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Services />
      <ContactTeaser />
    </>
  );
}
