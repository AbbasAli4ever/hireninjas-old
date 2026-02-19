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
    logo: "/image 20.svg",
    image: "/image 19.svg",
    stars: "/frame-2147224745.svg",
  },
  {
    quote:
      "From hiring to payroll, everything was seamless. Truly a global hiring partner.",
    company: "European Tech Firm",
    role: "HR Director",
    logo: "/image 20.svg",
    image: "/t2.svg",
    stars: "/frame-2147224745.svg",
  },
  {
    quote:
      "Hireninjas helped us scale our engineering team globally in weeks. The quality of talent and speed were unmatched.",
    company: "US-Based SaaS Company",
    role: "CTO",
    logo: "/image 20.svg",
    image: "/t3.svg",
    stars: "/frame-2147224745.svg",
  },
];

export const HeroContentSection = (): JSX.Element => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative max-sm:h-screen w-full bg-[#5c0917] overflow-hidden py-12 lg:py-20">
      <div className="absolute w-[500.36px] h-[503.03px] origin-top-left  left-32  rotate-[-58.56deg] bg-rose-400 blur-[127px]" />
      <div className="w-[1100.24px] h-[1055.18px] origin-top-right rotate-[-161.44deg] bg-rose-500 blur-[127px] absolute" />
      <div className="w-[1078px] h-[945px] origin-top-left rotate-180 bg-rose-800 blur-[177px] absolute" />
      <div className="w-[1078px] h-[945px] bg-rose-800 blur-[177px] absolute" />
      <Image
        src="/vector-1.svg"
        alt="Vector"
        width={1539}
        height={460}
        className="absolute lg:left-[63%] left-[104%] lg:top-1/2 top-[71%] -translate-x-1/2 -translate-y-1/2 pointer-events-none transform-gpu z-0"
      />
      <Image
        src="/Ellipse 31.svg"
        alt="Background"
        width={319}
        height={319}
        className="absolute left-[50%] lg:left-[30%] lg:top-1/2 top-[71%] -translate-x-1/2 -translate-y-1/2 pointer-events-none transform-gpu"
      />

      <div className="relative lg:max-w-[1440px] w-full mx-auto px-[35px] lg:px-8 max-sm:pt-28">
        <div className="relative min-h-[500px] lg:min-h-[650px]">
          {/* Slider Container */}
          <div className="relative w-full h-full overflow-hidden ">
            <div
              className="flex transition-transform duration-700 ease-in-out will-change-transform"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className=" flex-shrink-0 w-full justify-center"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
                    {/* Image Section */}
                    <div className="relative w-full h-[333px] sm:h-[400px] lg:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1 self-start lg:self-start lg:mt-8">
                      <Image
                        src={testimonial.image}
                        alt="Testimonial"
                        fill
                        className="object-cover object-top w-full max-w-[300px] sm:max-w-[400px] lg:w-[455px] lg:h-[500px]"
                        priority={index === 0}
                      />
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-col justify-center lg:space-y-6 order-1 lg:order-2">
                      {/* Stars */}
                      <div className="flex justify-start">
                        <Image
                          src={testimonial.stars}
                          alt="5 star rating"
                          width={120}
                          height={24}
                          className="w-24 sm:w-28 lg:w-32"
                        />
                      </div>

                      {/* Quote */}
                      <blockquote className="lg:max-w-full max-w-[300px] text-white font-satoshi font-medium tracking-wide lg:font-bold text-[16px] sm:text-xl lg:text-2xl xl:text-3xl lg:leading-relaxed leading-[17.039px] text-left">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Company Info */}
                      <div className="flex flex-row lg:items-center justify-start gap-4 sm:gap-6 pt-4">
                        <div className="text-left">
                          <div className="text-white font-bold sm:text-lg text-[14.604px] lg:text-xl">
                            {testimonial.company}
                          </div>
                          <div className="text-white/90 text-left text-[9.736px] lg:text-base leading-[7.302px] lg:leading-[12px]">
                            {testimonial.role}
                          </div>
                        </div>

                        <div className=" w-[1px] lg:h-12 h-[24.3px] bg-white/30" />

                        <div className="relative w-[74.848px] h-[23.732px] sm:w-28 sm:h-9 lg:w-32 lg:h-10">
                          <Image
                            src={testimonial.logo}
                            alt="Company Logo"
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <div className="absolute z-20 lg:bottom-[31px] -bottom-[30px] w-full flex justify-center lg:justify-start gap-4 lg:gap-[56px] mb-16 sm:mb-20 ">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={prevSlide}
                          className=" rounded-full border-2 border-white bg-transparent hover:bg-white/20 transition-colors w-10 h-10 sm:w-12 sm:h-12"
                          aria-label="Previous testimonial"
                        >
                          <ChevronLeftIcon className="!w-5 !h-5 lg:!w-[24px] lg:!h-[24px] text-white " />
                        </Button>

                        <Button
                          variant="outline"
                          size="icon"
                          onClick={nextSlide}
                          className=" rounded-full border-2 border-white bg-transparent hover:bg-white/20 transition-colors w-10 h-[40px] sm:w-12 sm:h-12"
                          aria-label="Next testimonial"
                        >
                          <ChevronRightIcon className="!w-5 !h-5 lg:!w-6 lg:!h-6 text-white" />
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
          <div className="absolute max-sm:bottom-[100px] bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-10 sm:w-14 bg-white"
                    : "w-2 sm:w-3 bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* <div className="absolute bottom-0 left-0 w-full lg:h-[300px] h-[147px] z-0 pointer-events-none ">
        <Image
          src="/Rectangle 193.svg"
          alt="bg overlay"
          fill
          className="object-cover"
        />
      </div> */}
      <div
        className="absolute bottom-0 left-0 w-full lg:h-[400px] h-[168px] z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #A02137 0%, #5c0917 50%, rgba(92, 9, 23, 0) 100%)",
        }}
      />
    </section>
  );
};
