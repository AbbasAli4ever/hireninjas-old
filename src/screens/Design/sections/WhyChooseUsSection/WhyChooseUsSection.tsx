"use client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import NumberFlow from "@number-flow/react";
import { motion } from "framer-motion";

const statsData = [
  {
    id: 1,
    value: 14,
    prefix: "",
    suffix: "+",
    start: 10,
    label: "Countries Covered",
    gradient:
      "bg-[linear-gradient(153deg,rgba(133,34,51,1)_0%,rgba(139,26,46,1)_100%)]",
    shadow:
      "shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent]",
    hasOpacity: true,
  },
  {
    id: 2,
    value: 15,
    prefix: "K ",
    suffix: "+",
    start: 10,
    label: "Talent Network",
    gradient:
      "bg-[linear-gradient(153deg,rgba(133,34,51,1)_0%,rgba(139,26,46,1)_100%)]",
    shadow: "",
    hasOpacity: true,
  },
  {
    id: 3,
    value: 9,
    prefix: "",
    suffix: "+",
    start: 1,
    label: "Years Of Excellence",
    gradient:
      "bg-[linear-gradient(153deg,rgba(133,34,51,1)_0%,rgba(139,26,46,1)_100%)]",
    shadow:
      "shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent]",
    hasOpacity: true,
  },
  {
    id: 4,
    value: 1445,
    start: 1000,
    prefix: "",
    suffix: "+",
    label: "Successful Placements",
    gradient:
      "bg-[linear-gradient(0deg,rgba(133,34,51,1)_0%,rgba(133,34,51,1)_100%),linear-gradient(145deg,rgba(123,20,37,1)_0%,rgba(138,39,56,1)_100%)]",
    shadow: "",
    hasOpacity: true,
  },
  {
    id: 5,
    value: 5,
    prefix: "",
    start: 1,
    suffix: "DAYS",
    label: "Avg. Hiring Time",
    gradient:
      "bg-[linear-gradient(145deg,rgba(123,20,37,1)_0%,rgba(138,39,56,1)_100%)]",
    shadow: "",
    hasOpacity: false,
  },
];

const trackingMap: Record<string, string> = {
  1: "tracking-[9.5px]",
  2: "tracking-[0px]",
  3: "tracking-[-0.6px]",
  4: "tracking-[-0.1px]",
  5: "tracking-[0px]",
};

export const WhyChooseUsSection = () => {
  const [animateNumbers, setAnimateNumbers] = useState(false);

  useEffect(() => {
    setAnimateNumbers(true);

    const interval = setInterval(() => {
      setAnimateNumbers(false);
      setTimeout(() => {
        setAnimateNumbers(true);
      }, 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex flex-col max-sm:bg-[#fef8fb] max-w-[1440px] mx-auto items-center gap-12 py-12 px-4 md:px-40 relative">
      <div className="flex flex-wrap items-start justify-center gap-6 w-full">
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex-1 
            lg:min-h-[141px]
            min-h-[150px]
            min-w-[159px]
            sm:min-w-[170px]
            md:min-w-[185px]
            lg:min-w-[200px]"
          >
            <Card
              key={stat.id}
              className={`${stat.gradient} ${stat.shadow} relative flex flex-col items-start gap-2 p-6 flex-1

            lg:min-h-[141px]
            min-h-[150px]
            min-w-[159px]
            sm:min-w-[170px]
            md:min-w-[185px]
            lg:min-w-[200px] rounded-2xl overflow-hidden border-0`}
            >
              <div
                className="
                absolute
                top-1/2
                right-[-60px]
                -translate-y-[60%]
                w-[180px]
                h-[180px]
                md:w-[220px]
                md:h-[220px]
                md:right-[-100px]
                rounded-full
                bg-[#5f0b19]
                opacity-25
                pointer-events-none
              "
              />
              <CardContent className="p-0 flex flex-col gap-2 relative z-5">
                <div className="inline-flex items-center">
                  <span
                    className={`font-satoshi font-bold text-white text-[35px] lg:text-[44px] leading-[52px] whitespace-nowrap tabular-nums ${trackingMap[stat.id] ?? "tracking-[0px]"}`}
                  >
                    <span>{stat.prefix}</span>
                    <NumberFlow
                   
                      value={animateNumbers ? stat.value : stat.start}
                      format={{ notation: "standard" }}
                      willChange={true}
                      transformTiming={{ duration: 1000 }}
                      spinTiming={{ duration: 1100 }}
                      opacityTiming={{ duration: 350 }}
                    />
                    <span>{stat.suffix}</span>
                  </span>
                </div>
                <p className="font-satoshi font-bold text-white text-[12.129px] lg:text-[14px] tracking-[0] leading-[14.555px] lg:leading-[19.2px]">
                  {stat.label}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
