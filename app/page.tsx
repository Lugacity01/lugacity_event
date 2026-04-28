import { Hero } from "@/components/Hero";

import { WhyAttend } from "@/components/WhyAttend";
import { EventDetails } from "@/components/EventDetails";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-navy">
      <Hero />
      <EventDetails />

      <WhyAttend />
    </main>
  );
}
