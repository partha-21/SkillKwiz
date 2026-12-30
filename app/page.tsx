"use client";
import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Main container with relative positioning */}
      <div className="relative">
        {/* Hero: runs under the fixed header */}
        <section className="relative -mt-16 md:-mt-20 w-full overflow-hidden rounded-b-3xl text-white lg:h-[65svh]" style={{ zIndex: 1 }}>
          <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          </video>
          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-[3fr_2fr] items-center gap-4 px-5 md:px-10 pt-24 md:pt-32 pb-[12vw] lg:h-full lg:pt-20 lg:pb-[10svh]">
            <div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                Master Your Skills with Engaging Quizzes!
              </h1>
              <p className="text-sm md:text-xl max-w-xl mb-6">
                Interactive, fun, and personalized learning designed to boost your knowledge effortlessly.
              </p>
              <Link href="/services" className="inline-flex bg-[#f73e5d] text-white text-sm md:text-base px-6 py-2 md:px-8 md:py-3 rounded-full font-medium hover:bg-opacity-90">
                Get Started
              </Link>
            </div>
            <Image src="/images/homepage/home_globe.gif" alt="" width={600} height={400} className="w-full max-w-md h-auto justify-self-center lg:max-h-[38svh] lg:object-contain" />
          </div>
        </section>

        {/* Call center art overlaps the hero; ribbon sits on its lower left */}
        <div className="relative -mt-[10vw] lg:-mt-[10svh]" style={{ zIndex: 2 }}>
          <Image src="/images/homepage/call-center.png" alt="Call center agents with headsets" width={1920} height={980} priority className="w-full h-auto lg:h-[45svh] lg:object-contain lg:object-bottom" />
          <h2
            className="absolute bottom-0 left-0 bg-[#e9a11d] text-white text-sm sm:text-xl lg:text-2xl font-bold text-center leading-snug py-3 pl-4 pr-10 md:py-5 md:pl-8 md:pr-16"
            style={{ clipPath: "polygon(0 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 0 100%)" }}
          >
            SkillKwiz – Verified Skills,
            <br />
            Simplified Hiring
          </h2>
        </div>

        <div className="relative" style={{ zIndex: 3 }}>
          {/* Letter Carousel - Added right after the SkillKwiz tag */}
          <div className="mt-8 mb-12">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
