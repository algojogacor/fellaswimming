import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { BrandIntro } from "@/components/site/brand-intro";
import { Programs } from "@/components/site/programs";
import { LearningPrinciples } from "@/components/site/learning-principles";
import { ClassFormats } from "@/components/site/class-formats";
import { WhyChoose } from "@/components/site/why-choose";
import { UserJourney } from "@/components/site/user-journey";
import { Coaching } from "@/components/site/coaching";
import { Gallery } from "@/components/site/gallery";
import { ProgressStories } from "@/components/site/progress-stories";
import { Faq } from "@/components/site/faq";
import { FinalCta } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandIntro />
        <Programs />
        <LearningPrinciples />
        <ClassFormats />
        <WhyChoose />
        <UserJourney />
        <Coaching />
        <Gallery />
        <ProgressStories />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
