import ContactForm from "@/components/ContactForm";

/** The brief takes the whole window, less the nav above it. */
export default function Cta() {
  return (
    <section className="overflow-clip px-6 sm:px-10 lg:px-16 xl:px-24">
      <ContactForm />
    </section>
  );
}
