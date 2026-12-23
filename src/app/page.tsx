import type { Metadata } from "next";
import ContactTeaser from "@/components/ContactTeaser";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import Wall from "@/components/Wall";
import WhatIBuild from "@/components/WhatIBuild";
import { about, site } from "@/data/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells search engines who the site belongs to. Only facts shown on the site. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: site.url + about.headshot,
  jobTitle: "Full-stack developer",
  address: { "@type": "PostalAddress", addressLocality: "Enugu", addressCountry: "NG" },
  sameAs: site.socials.map((social) => social.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <WhatIBuild />
      <Wall />
      <Testimonials />
      <ContactTeaser />
    </>
  );
}
