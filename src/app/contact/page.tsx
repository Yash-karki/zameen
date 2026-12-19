import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import BlueprintGrid from "@/components/architectural/BlueprintGrid";
import ContactForm from "@/sections/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Speak with ZAMEEN about buying, selling, renting or investing in property.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <BlueprintGrid />
        <Container className="relative grid min-h-[calc(100vh-var(--navbar-height))] items-center gap-12 py-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="architectural-label">Start a Conversation</p>
            <h1 className="mt-6 font-serif text-[clamp(58px,8vw,112px)] leading-[0.92]">Let&apos;s find<br />the right address.</h1>
            <p className="mt-8 max-w-md text-sm leading-8 text-white/55 md:text-base">
              Tell us what you are looking for. We will help you frame the next step.
            </p>
          </div>

          <div className="blueprint-frame bg-[#191919] p-6 md:p-10">
            <h2 className="mb-7 font-serif text-4xl">Property enquiry</h2>
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}