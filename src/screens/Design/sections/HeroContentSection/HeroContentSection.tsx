"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    quote:
      "Hireninjas helped us scale our engineering team globally in weeks. The quality of talent and speed were unmatched.",
    company: "US-Based SaaS Company",
    role: "CTO",
    logo: "/image-20.png",
    image: "/t1.svg",
    stars: "/frame-2147224745.svg",
  },
  {
    quote:
      "From hiring to payroll, everything was seamless. Truly a global hiring partner.",
    company: "European Tech Firm",
    role: "HR Director",
    logo: "/image-20-1.png",
    image: "/t2.svg",
    stars: "/frame-2147224745.svg",
  },
  {
    quote:
      "Hireninjas helped us scale our engineering team globally in weeks. The quality of talent and speed were unmatched.",
    company: "US-Based SaaS Company",
    role: "CTO",
    logo: "/image-20-2.png",
    image: "/t3.svg",
    stars: "/frame-2147224745.svg",
  },
];

export const HeroContentSection = (): JSX.Element => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="relative w-full bg-[#5c0917] overflow-hidden py-12 lg:py-20">

      <Image
        src="/vector-1.svg"
        alt="Vector"
        width={1539}
        height={460}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />


      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[650px]">

          {/* Slider Container */}
          {/* Slider Container */}
          <div className="relative w-full h-full overflow-hidden">

            <div
              className="flex transition-transform duration-700 ease-in-out will-change-transform"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >

              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="min-w-full flex-shrink-0"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">

                    {/* Image Section */}
                    <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
                      <Image
                        src={testimonial.image}
                        alt="Testimonial"
                        fill
                        className="object-cover object-top"
                        priority={index === 0}
                      />
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-col justify-center space-y-6 order-1 lg:order-2">

                      {/* Stars */}
                      <div className="flex justify-center lg:justify-start">
                        <Image
                          src={testimonial.stars}
                          alt="5 star rating"
                          width={120}
                          height={24}
                          className="w-24 sm:w-28 lg:w-32"
                        />
                      </div>

                      {/* Quote */}
                      <blockquote className="text-white font-bold text-lg sm:text-xl lg:text-2xl xl:text-3xl leading-relaxed text-center lg:text-left">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Company Info */}
                      <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-4">
                        <div className="text-center sm:text-left">
                          <div className="text-white font-bold text-base sm:text-lg lg:text-xl">
                            {testimonial.company}
                          </div>
                          <div className="text-white/90 text-sm sm:text-base">
                            {testimonial.role}
                          </div>
                        </div>

                        <div className="hidden sm:block w-[1px] h-12 bg-white/30" />

                        <div className="relative w-24 h-8 sm:w-28 sm:h-9 lg:w-32 lg:h-10">
                          <Image
                            src={testimonial.logo}
                            alt="Company Logo"
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <div className="absolute bottom-0 flex gap-4 sm:gap-6 mb-16 sm:mb-20">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={prevSlide}
                          className="rounded-full border-2 border-white bg-transparent hover:bg-white/20 transition-colors w-10 h-10 sm:w-12 sm:h-12"
                          aria-label="Previous testimonial"
                        >
                          <ChevronLeftIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          onClick={nextSlide}
                          className="rounded-full border-2 border-white bg-transparent hover:bg-white/20 transition-colors w-10 h-10 sm:w-12 sm:h-12"
                          aria-label="Next testimonial"
                        >
                          <ChevronRightIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Navigation Buttons */}


          {/* Pagination Dots */}
          <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${activeIndex === index
                  ? "w-10 sm:w-14 bg-white"
                  : "w-2 sm:w-3 bg-white/50 hover:bg-white/70"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[210px] z-0 pointer-events-none">
        <Image
          src="/bb.svg"
          alt=""
          fill
          className="object-cover"
        />
      </div>


    </section>
  );
};
