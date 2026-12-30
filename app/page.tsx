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
    <div className="min-h-screen bg-white">
      {/* Hero Video Section */}
      <section className="relative w-full h-[380px] sm:h-[430px] md:h-[470px] bg-[#041f56] text-white overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#041b4e]/25" aria-hidden="true" />

        <div className="max-w-5xl mx-auto px-6 relative z-10 h-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full py-8">
            <div className="max-w-md">
              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-tight mb-3">
                Assessments in Secure Centers
              </h1>
              <p className="text-sm sm:text-[15px] text-blue-100 leading-relaxed mb-6">
                Authenticated skill evaluations conducted in secure,
                content-aware environments — helping you hire verified talent
                faster.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-7 py-2.5 rounded-full text-sm font-semibold hover:bg-[#e13250] transition-colors shadow-sm"
              >
                Get Started
              </Link>
            </div>

            <div className="hidden md:flex justify-center items-center">
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz global assessment network"
                width={420}
                height={320}
                className="w-full max-w-[300px] lg:max-w-[340px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call Center 3D Figures on Clean White */}
      <section className="w-full bg-white pt-6 sm:pt-8 pb-2">
        <div className="max-w-4xl mx-auto px-6 flex justify-center">
          <Image
            src="/images/homepage/call-center.png"
            alt="Professionals taking assessments with headsets"
            width={1000}
            height={510}
            priority
            className="w-full max-w-xl sm:max-w-2xl h-auto object-contain"
          />
        </div>
      </section>

      {/* SkillKwiz Yellow Tag + Letter Carousel */}
      <section className="w-full bg-white pt-2 pb-10 md:pb-12">
        <div className="max-w-5xl mx-auto px-6 mb-3">
          <div className="inline-block bg-[#f6c648] text-[#1f2937] px-5 py-2 -skew-x-6 rounded-[2px] shadow-sm">
            <h2 className="skew-x-6 text-sm sm:text-base font-bold tracking-tight">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>
        <LetterCarousel />
      </section>

      {/* Rest of the content */}
      <div className="bg-white">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
