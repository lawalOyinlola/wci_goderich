import { Suspense } from "react";
import HeroCarousel from "@/components/homePage/sections/HeroCarousel";
import { ShilohCountdown } from "@/components/homePage/ShilohCountdown";
import Features from "@/components/homePage/sections/Features";
import Welcome from "@/components/homePage/sections/Welcome";
import ChurchServices from "@/components/homePage/sections/ChurchServices";
// UpcomingEvents hidden (template data only).
// FeaturedSermons hidden (template data only).
import Donation from "@/components/homePage/sections/Donation";
import Gallery from "@/components/homePage/sections/Gallery";
import BirthdaysWrapper from "@/components/homePage/BirthdaysWrapper";
// Testimonies hidden for now (sample data only).
// import TestimoniesWrapper from "@/components/homePage/TestimoniesWrapper";
import ChurchLocation from "@/components/homePage/sections/ChurchLocation";
import GallerySkeleton from "@/components/homePage/GallerySkeleton";
import BirthdaysSkeleton from "@/components/homePage/BirthdaysSkeleton";
// import TestimoniesSkeleton from "@/components/homePage/TestimoniesSkeleton";
import ChurchLocationSkeleton from "@/components/homePage/ChurchLocationSkeleton";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata("home");

export default async function Home() {
  return (
    <>
      <HeroCarousel />
      {/* Fixed to the viewport, so it lives outside the hero's animated
          (transformed) wrappers. */}
      <ShilohCountdown />
      <Features />
      <Welcome />
      <ChurchServices />
      {/* <UpcomingEvents />
      <FeaturedSermons /> */}
      <Donation />
      <Suspense fallback={<GallerySkeleton />}>
        <Gallery />
      </Suspense>
      <Suspense fallback={<BirthdaysSkeleton />}>
        <BirthdaysWrapper />
      </Suspense>
      {/* Testimonies hidden for now (sample data only).
      <Suspense fallback={<TestimoniesSkeleton />}>
        <TestimoniesWrapper />
      </Suspense>
      */}
      <Suspense fallback={<ChurchLocationSkeleton />}>
        <ChurchLocation />
      </Suspense>
    </>
  );
}
