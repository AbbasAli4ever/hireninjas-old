"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const featureCardsRow1 = [
  {
    icon: "/talent.svg",
    alt: "Talent",
    title: "Top 1% Talent, Pre-Vetted",
    description:
      "Our global recruiters and AI-driven screening ensure you meet only highly qualified, culture-fit candidates.",
    highlighted: true,
  },
  {
    icon: "/calender1.svg",
    alt: "Calender",
    title: "Hire in Days,Not in Months",
    description:
      "Receive a pre-screened talent shortlist within 3-5 working days. No more missed opportunities.",
    highlighted: false,
  },
  {
    icon: "/global.svg",
    alt: "Global",
    title: "Truly Global Hiring",
    description:
      "Hire across 150+ countries without setting up physical entities. We handle compliance and payroll.",
    highlighted: false,
  },
];

const featureCardsRow2 = [
  {
    icon: "/focus.svg",
    alt: "Focus",
    title: "Industry-Focused Hiring",
    description:
      "Specialized in digital, tech, SaaS, eCommerce, marketing and growth-driven businesses.",
    highlighted: false,
    opacityClass: "",
  },
  {
    icon: "/pay.svg",
    alt: "Pay",
    title: "Pay Only When You Hire",
    description:
      "No retainers. No upfront fees. You only pay once you've selected a candidate who joins your team.",
    highlighted: false,
    opacityClass: "opacity-50",
  },
  {
    icon: "/support.svg",
    alt: "Support",
    title: "Dedicated Support, Always",
    description:
      "Each client gets a dedicated Hiring Manager & HR Partner for smooth communication and long-term success.",
    highlighted: false,
    opacityClass: "opacity-50",
  },
];

export const HowItWorksSection = () => {
  return (
    <section
      id="whyus"
      className="relative flex flex-col max-sm:bg-[#fef8fb] max-w-[1440px] pt-10 mx-auto  gap-4 sm:gap-12 lg:px-[115px] lg:py-[100px] bg-[white] "
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <div className="lg:items-center justify-center gap-6 self-stretch w-full flex lg:flex-row flex-col relative lg:px-0 px-[24px]">
          <div className="relative flex-1">
            <h2 className="font-dela font-normal text-[20px] lg:text-[40px] tracking-[-0.20px] lg:tracking-[-0.40px] leading-[22px] lg:leading-[44px]">
              Why Companies
              <br />
              Choose Hireninjas
            </h2>
          </div>

          <div className="relative lg:max-w-[506px] opacity-70 font-satoshi font-medium text-style text-[16px] lg:text-lg tracking-[-0.16px] lg:tracking-[-0.18px] leading-[22px]">
            Hireninjas helps companies worldwide hire, manage, and scale teams
            effortlessly. From sourcing elite professionals to payroll,
            compliance, and workforce management, we handle it all
          </div>
        </div>
      </motion.div>

      <div className="lg:block hidden absolute top-[207px] left-[-142px] lg:w-[1802px] h-[724px] rounded-[901px/212px] blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,1)_0%,rgba(178,40,201,0)_100%)] opacity-10 pointer-events-none" />

      <div className="lg:block hidden absolute top-[364px] left-[522px] lg:w-[628px] h-[382px] rounded-[314px/191px] opacity-10 blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,1)_0%,rgba(229,68,114,0)_100%)] pointer-events-none" />

      <div className="flex flex-col items-start gap-3 sm:gap-6 relative self-stretch w-full lg:px-0 px-[24px]">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.5 }}
        >
          <div className="lg:grid lg:grid-cols-3 gap-3  sm:gap-6 w-full flex flex-col">
            {featureCardsRow1.map((feature, index) => (
              <Card
                key={`feature-row1-${index}`}
                className={`${
                  feature.highlighted
                    ? "bg-white/60 rounded-[16px]"
                    : "bg-white/60 rounded-[16px]"
                } rounded-2xl border-2 border-solid border-white`}
              >
                <CardContent className="flex items-start gap-2 p-6">
                  <Image
                    className="w-7 h-7 flex-shrink-0"
                    alt={feature.alt}
                    src={feature.icon}
                    width={28}
                    height={28}
                  />

                  <div className="flex flex-col items-start gap-2 flex-1">
                    <h3 className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-base tracking-[-0.16px] leading-[17.1px]">
                      {feature.title}
                    </h3>

                    <p className="opacity-50 [font-family:'Satoshi-Regular',Helvetica] font-normal text-style text-sm tracking-[0] leading-[19.6px]">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.5 }}
        >
          <div className="lg:grid lg:grid-cols-3 gap-3 max-sm:pb-1 sm:gap-6 w-full flex flex-col">
            {featureCardsRow2.map((feature, index) => (
              <Card
                key={`feature-row2-${index}`}
                className="bg-white/60 rounded-2xl border-2 border-solid border-white  backdrop-brightness-[110%]"
              >
                <CardContent className="flex items-start gap-2 p-6">
                  <Image
                    className="w-7 h-7 flex-shrink-0"
                    alt={feature.alt}
                    src={feature.icon}
                    width={28}
                    height={28}
                  />

                  <div className="flex flex-col items-start gap-2 flex-1">
                    <h3 className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-base tracking-[-0.16px] leading-[17.1px]">
                      {feature.title}
                    </h3>

                    <p
                      className={`${feature.opacityClass || "opacity-50"} [font-family:'Satoshi-Regular',Helvetica] font-normal ${index === 0 ? "text-[#333333]" : "text-style"} text-sm tracking-[0] leading-[19.6px]`}
                    >
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
