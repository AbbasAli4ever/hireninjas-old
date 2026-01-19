import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "Hireninjas helped us scale our engineering team globally in weeks. The quality of talent and speed were unmatched.",
    company: "US-Based SaaS Company",
    role: "CTO",
    logo: "/image-20.png",
    image: "/image-19.png",
    stars: "/frame-2147224745.svg",
  },
  {
    quote:
      "From hiring to payroll, everything was seamless. Truly a global hiring partner.",
    company: "European Tech Firm",
    role: "HR Director",
    logo: "/image-20-1.png",
    image: "/image-19.png",
    stars: "/frame-2147224745.svg",
  },
  {
    quote:
      "Hireninjas helped us scale our engineering team globally in weeks. The quality of talent and speed were unmatched.",
    company: "US-Based SaaS Company",
    role: "CTO",
    logo: "/image-20-2.png",
    image: "/image-19.png",
    stars: "/frame-2147224745.svg",
  },
];

const paginationDots = [
  { width: "w-[58.32px]", opacity: "opacity-100" },
  { width: "w-[12.54px]", opacity: "opacity-50" },
  { width: "w-[12.54px]", opacity: "opacity-50" },
];

export const HeroContentSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[741px] bg-[#5c0917] overflow-hidden">
      <Image
        className="absolute top-[142px] -left-14"
        alt="Vector"
        src="/vector-1.svg"
        width={1539}
        height={460}
      />

      <div className="absolute left-40 bottom-[120px] w-[455px] h-[500px] flex overflow-hidden">
        <div className="inline-flex w-[1465px] h-[500px] relative items-center gap-[50px]">
          {testimonials.map((testimonial, index) => (
            <Image
              key={`testimonial-image-${index}`}
              className="relative"
              alt="Testimonial"
              src={testimonial.image}
              width={455}
              height={500}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-[530px] left-0 w-[1441px] h-[211px] bg-[linear-gradient(180deg,rgba(99,11,26,0)_0%,rgba(120,19,37,1)_100%)]" />

      <Image
        className="absolute top-0 left-0"
        alt="Background"
        src="/bg-1.png"
        width={1440}
        height={741}
      />

      <div className="inline-flex items-center gap-[5.02px] absolute top-[629px] left-[787px]">
        {paginationDots.map((dot, index) => (
          <button
            key={`pagination-dot-${index}`}
            className={`relative ${dot.width} h-[12.54px] bg-white rounded-[3483.64px] ${dot.opacity} transition-all cursor-pointer hover:opacity-100`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="flex w-[150px] items-center justify-between absolute top-[439px] left-[787px]">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full border-2 border-white bg-transparent hover:bg-white/10 p-2.5"
          aria-label="Previous testimonial"
        >
          <ChevronLeftIcon className="w-8 h-8 text-white" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="rounded-full border-2 border-white bg-transparent hover:bg-white/10 p-2.5"
          aria-label="Next testimonial"
        >
          <ChevronRightIcon className="w-8 h-8 text-white" />
        </Button>
      </div>

      <Image
        className="absolute right-[-166px] bottom-[-360px]"
        alt="Decorative ellipse"
        src="/ellipse-2.svg"
        width={1078}
        height={945}
      />

      <Image
        className="absolute right-[636px] bottom-[-360px]"
        alt="Decorative ellipse"
        src="/ellipse-3.svg"
        width={1078}
        height={945}
      />

      <div className="absolute top-[203px] left-[787px] w-[493px] h-[204px] flex overflow-hidden">
        <div className="inline-flex w-[1561px] h-[204px] relative items-center gap-[41px]">
          {testimonials.map((testimonial, index) => (
            <Card
              key={`testimonial-card-${index}`}
              className={`flex flex-col w-[493px] items-start gap-6 relative bg-transparent border-0 shadow-none ${index > 0 ? "opacity-0" : ""}`}
            >
              <CardContent className="flex flex-col gap-6 p-0">
                <Image
                  className="relative flex-[0_0_auto]"
                  alt="Rating stars"
                  src={testimonial.stars}
                  width={120}
                  height={24}
                />

                <blockquote className="relative self-stretch opacity-80 [font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-2xl tracking-[0] leading-7">
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                <div className="inline-flex items-center gap-5 relative flex-[0_0_auto]">
                  <div className="inline-flex flex-col items-start gap-2 relative flex-[0_0_auto]">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-2xl tracking-[0] leading-7 whitespace-nowrap">
                      {testimonial.company}
                    </div>

                    <div className="relative [font-family:'Satoshi-Regular',Helvetica] font-normal text-white text-base tracking-[0] leading-3">
                      {testimonial.role}
                    </div>
                  </div>

                  <Image
                    className="relative object-cover"
                    alt="Divider"
                    src="/line-11.svg"
                    width={1}
                    height={40}
                  />

                  <Image
                    className="relative"
                    alt="Company logo"
                    src={testimonial.logo}
                    width={123}
                    height={39}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
