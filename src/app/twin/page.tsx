import type { Metadata } from "next";
import { DigitalTwinChat } from "@/components/digital-twin-chat";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Digital Twin",
  description:
    "Chat with the Digital Twin of Tina Lambert and ask questions about her career, training, and professional background.",
};

export default function TwinPage() {
  return (
    <>
      <PageHero
        kicker="Digital Twin"
        title="Ask the career, in conversation."
        copy="This Digital Twin answers questions about my path through operations, film production, immersive training, and software development. It stays with the published record."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <DigitalTwinChat />
      </section>
    </>
  );
}
