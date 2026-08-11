import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { CareerJourney } from "@/components/sections/career-journey";
import { TransformationTimeline } from "@/components/sections/transformation-timeline";
import { CareerPersonas } from "@/components/sections/career-personas";
import { CareerGraph } from "@/components/sections/career-graph";
import { CareerReadiness } from "@/components/sections/career-readiness";
import { Learning } from "@/components/sections/learning";
import { Projects } from "@/components/sections/projects";
import { CareerInspirations } from "@/components/sections/career-inspirations";
import { SuccessStories } from "@/components/sections/success-stories";
import { WhyMyMentor } from "@/components/sections/why-mymentor";
import { PlatformAudience } from "@/components/sections/platform-audience";
import { CareerInsights } from "@/components/sections/career-insights";
import { MentorBooking } from "@/components/sections/mentor-booking";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Problem />
        <CareerJourney />
        <TransformationTimeline />
        <CareerPersonas />
        <CareerGraph />
        <CareerReadiness />
        <Learning />
        <Projects />
        <CareerInspirations />
        <SuccessStories />
        <WhyMyMentor />
        <PlatformAudience />
        <CareerInsights />
        <MentorBooking />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
