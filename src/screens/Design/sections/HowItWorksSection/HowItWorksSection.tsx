import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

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
    icon: "/calender.svg",
    alt: "Calender",
    title: "Hire in Days,Not in Months",
    description:
      "Receive a pre-screened talent shortlist within 3–5 working days. No more missed opportunities.",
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

export const HowItWorksSection = (): JSX.Element => {
  return (
    <section className="relative flex flex-col w-full items-center gap-12 px-40 py-[100px] bg-[#fffafb]">
      <div className="items-center justify-center gap-6 self-stretch w-full flex relative">
        <div className="relative flex-1">
          <h2 className="[font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] tracking-[-0.40px] leading-[44px]">
            Why Companies
            <br />
            Choose Hireninjas
          </h2>
        </div>

        <div className="relative w-[506px] opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-lg tracking-[-0.18px] leading-[22px]">
          Hireninjas helps companies worldwide hire, manage, and scale teams
          effortlessly. From sourcing elite professionals to payroll,
          compliance, and workforce management, we handle it all
        </div>
      </div>

      <div className="absolute top-[407px] left-[-142px] w-[1802px] h-[424px] rounded-[901px/212px] blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,1)_0%,rgba(178,40,201,0)_100%)] opacity-10 pointer-events-none" />

      <div className="absolute top-[364px] left-[522px] w-[628px] h-[382px] rounded-[314px/191px] opacity-10 blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,1)_0%,rgba(229,68,114,0)_100%)] pointer-events-none" />

      <div className="flex flex-col items-start gap-6 relative self-stretch w-full">
        <div className="grid grid-cols-3 gap-6 w-full">
          {featureCardsRow1.map((feature, index) => (
            <Card
              key={`feature-row1-${index}`}
              className={`${
                feature.highlighted
                  ? "bg-[#ffffffe6] shadow-[5px_6px_17px_#dbc7c71a,19px_24px_30px_#dbc7c717,42px_53px_41px_#dbc7c70d,75px_94px_48px_#dbc7c703,117px_147px_53px_transparent,inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
                  : "bg-[#ffffff99] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
              } rounded-2xl border-2 border-solid border-white backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)]`}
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

        <div className="grid grid-cols-3 gap-6 w-full">
          {featureCardsRow2.map((feature, index) => (
            <Card
              key={`feature-row2-${index}`}
              className="bg-[#ffffff99] rounded-2xl border-2 border-solid border-white backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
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
      </div>
    </section>
  );
};
