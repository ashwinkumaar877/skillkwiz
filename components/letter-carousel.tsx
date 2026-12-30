"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  image: string;
  alt: string;
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Skill Assessment verification card",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Selecting top verified talent",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Professionals taking assessments in secure centers",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Tested certification seal and stack of books with graduation cap",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="relative overflow-hidden rounded-xl bg-white border border-gray-200 shadow-sm">
        <div className="relative h-[260px] sm:h-[290px] md:h-[310px] w-full">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              aria-hidden={index !== currentSlide}
              className={`absolute inset-0 w-full h-full bg-white transition-all duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0 z-10"
                  : index < currentSlide
                    ? "opacity-0 -translate-x-full z-0 pointer-events-none"
                    : "opacity-0 translate-x-full z-0 pointer-events-none"
              }`}
            >
              {/* Soft centered background image */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="relative w-full max-w-lg h-full opacity-45">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={index === 0 || index === 3}
                    className="object-contain object-center"
                  />
                </div>
              </div>

              {/* Letter tiles + frosted white title card */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center px-12 sm:px-16 pb-6">
                <div className="flex justify-center items-center gap-2 sm:gap-3 mb-4">
                  {slide.letters.map((letter, letterIndex) => (
                    <span
                      key={letterIndex}
                      className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center rounded-md bg-gradient-to-br from-[#00418d] to-[#0d63c7] text-white text-lg sm:text-2xl font-bold shadow-md transition-transform duration-200 hover:scale-105"
                    >
                      {letter}
                    </span>
                  ))}
                </div>

                <div className="bg-white/90 backdrop-blur-[2px] rounded-lg px-5 sm:px-8 py-2.5 sm:py-3 shadow-sm text-center max-w-md">
                  <h3 className="text-lg sm:text-2xl font-bold text-[#00418d] mb-0.5">
                    {slide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-[#00418d]" />
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.title}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-6"
                  : "bg-gray-300 hover:bg-gray-400 w-2"
              }`}
              aria-label={`Go to ${slide.title} slide`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
