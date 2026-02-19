"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const featureCards = [
  {
    icon: "/uil-share.svg",
    title: "Share Your Requirements",
    description:
      "Tell us who you need. Skills, experience, location — we align instantly.",
  },
  {
    icon: "/proicons-branch-compare.svg",
    title: "Talent\nMatching",
    description:
      "Our recruiters source and screen top talent using technical interviews and assessments.",
  },
  {
    icon: "/frame.svg",
    title: "Interview &\nSelect",
    description:
      "You interview only the best-matched candidates. We handle scheduling and coordination.",
    iconWidth: "w-[51px]",
  },
  {
    icon: "/hugeicons-computer-user.svg",
    title: "Hire &\nOnboard",
    description:
      "Our recruiters source and screen top talent using technical interviews and assessments.",
  },
];

export const HeroBannerSection = () => {
  return (
    <section className="relative w-full bg-white py-[50px] lg:py-[100px] overflow-hidden">
      <Image
        className="absolute inset-0 w-full h-full object-cover"
        alt="Background"
        src="/bg.png"
        fill
      />

      <div className="relative flex flex-col max-w-[1120px] mx-auto items-center gap-8 lg:gap-12 px-[24px] lg:px-4">
        <header className="flex flex-col items-center gap-2 lg:gap-4">
          <h2 className="[font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[28px] lg:text-[40px] lg:text-center tracking-[-0.28px] lg:tracking-[-0.40px] leading-[32px] lg:leading-[44px]">
            How Hireninjas Works
          </h2>

          <p className="max-w-[772px] opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-[16px] lg:text-lg lg:text-center tracking-[-0.14px] lg:tracking-[-0.18px] leading-[20px] lg:leading-[22px]">
            Unlike traditional EORs, Hireninjas operates with fully managed
            systems and dedicated teams.
          </p>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6 w-full">
          {/* First image - Full width on mobile (row 1), left side on desktop (row 1) */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="col-span-2 lg:col-span-6"
          >
            <Image
              className="w-full h-[200px] lg:h-[299px] rounded-2xl object-cover"
              alt="Team collaboration"
              src="/rectangle-188.png"
              width={540}
              height={299}
            />
          </motion.div>

          {/* First two cards - Row 2 on mobile, right side on desktop (row 1) */}
          {featureCards.slice(0, 2).map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="col-span-1 lg:col-span-3 h-[240px] lg:h-[299px]"
            >
              <Card
                key={index}
                className="col-span-1 lg:col-span-3 h-[240px] lg:h-[299px] bg-[#ffffff99] rounded-2xl border-none backdrop-blur-[2px] lg:max-w-full"
              >
                <CardContent className="flex flex-col h-full justify-between p-4 lg:p-6">
                  <Image
                    className={`${card.iconWidth || "w-10 lg:w-12"} h-10 lg:h-12`}
                    alt={card.title}
                    src={card.icon}
                    width={48}
                    height={48}
                  />

                  <div>
                    <h3 className="font-bold text-[18px] lg:text-2xl whitespace-pre-line">
                      {card.title}
                    </h3>
                    <p className="text-[12px] lg:text-sm opacity-80">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {/* Second image - Row 3 on mobile (full width), hidden on desktop here */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="col-span-2 lg:hidden"
          >
            <Image
              className="w-full h-[200px] rounded-2xl object-cover"
              alt="Team collaboration"
              src="/rectangle-188-1.png"
              width={540}
              height={299}
            />
          </motion.div>

          {/* Next two cards - Row 4 on mobile, left side on desktop (row 2) */}
          {featureCards.slice(2, 4).map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="col-span-1 lg:col-span-3 h-[240px] lg:h-[299px]"
            >
              <Card
                key={index}
                className="col-span-1 lg:col-span-3 h-[240px] lg:h-[299px] bg-[#ffffff99] rounded-2xl border-none backdrop-blur-[2px]"
              >
                <CardContent className="flex flex-col h-full justify-between p-4 lg:p-6">
                  <Image
                    className={`${card.iconWidth || "w-10 lg:w-12"} h-10 lg:h-12`}
                    alt={card.title}
                    src={card.icon}
                    width={48}
                    height={48}
                  />

                  <div>
                    <h3 className="font-bold text-[18px] lg:text-2xl whitespace-pre-line">
                      {card.title}
                    </h3>
                    <p className="text-[12px] lg:text-sm opacity-80">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {/* Second image - Right side on desktop (row 2), hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="col-span-2 lg:col-span-6 hidden lg:block"
          >
            <Image
              className="w-full h-[299px] rounded-2xl object-cover"
              alt="Team collaboration"
              src="/rectangle-188-1.png"
              width={540}
              height={299}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
