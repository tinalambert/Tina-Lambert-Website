import type { Metadata } from "next";
import { JourneyTimeline } from "@/components/journey-timeline";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Career Journey",
  description:
    "The career journey of Tina Lambert, from operations and film production to full stack software development.",
};

export default function JourneyPage() {
  return (
    <>
      <PageHero
        kicker="Career journey"
        title="A path built in public-facing work, then in code."
        copy="Software is the current chapter. The earlier chapters taught client care, production discipline, visual communication, and the operational tempo that complex delivery requires."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <JourneyTimeline />
      </section>
    </>
  );
}
