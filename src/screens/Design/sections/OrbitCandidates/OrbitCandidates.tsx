"use client";

import { Button } from "@/components/ui/button";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const users = [
  { id: 1, img: "/users/u1.svg" },
  { id: 2, img: "/users/u2.svg" },
  { id: 3, img: "/users/u3.svg" },
  { id: 4, img: "/users/u4.svg" },
  { id: 5, img: "/users/u5.svg" },
  { id: 6, img: "/users/u6.svg" },
  { id: 7, img: "/users/u7.svg" },
];

const Orbit = ({
  radiusMobile,
  radiusDesktop,
  duration,
  items,
}: {
  radiusMobile: number;
  radiusDesktop: number;
  duration: number;
  items: typeof users;
}) => {
  return (
    <>
      {/* Mobile Orbit */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none lg:hidden"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
        }}
      >
        {items.map((user, index) => {
          const angle = (360 / items.length) * index;

          return (
            <div
              key={user.id}
              className="absolute"
              style={{
                transform: `
                  rotate(${angle}deg)
                  translate(${radiusMobile}px)
                  rotate(-${angle}deg)
                `,
              }}
            >
              <div className="w-[36px] h-[36px] rounded-full overflow-hidden border-2 border-[#EDEDED] shadow-2xl ring-2 ring-[#EDEDED] bg-[#EDEDED]">
                <Image
                  src={user.img}
                  alt="user"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Desktop Orbit */}
      <motion.div
        className="absolute inset-0 hidden lg:flex items-center justify-center z-0 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
        }}
      >
        {items.map((user, index) => {
          const angle = (360 / items.length) * index;

          return (
            <div
              key={user.id}
              className="absolute"
              style={{
                transform: `
                  rotate(${angle}deg)
                  translate(${radiusDesktop}px)
                  rotate(-${angle}deg)
                `,
              }}
            >
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#EDEDED] shadow-2xl ring-2 ring-[#EDEDED] bg-[#EDEDED]">
                <Image
                  src={user.img}
                  alt="user"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
            </div>
          );
        })}
      </motion.div>
    </>
  );
};

const OrbitCandidates = () => {
  return (
    <>
      <section className="relative flex items-center justify-center w-full h-[450px] lg:h-[1000px] bg-gradient-to-br from-pink-50 to-purple-50 overflow-hidden py-[20px]">
        {/* Radial Glow Background */}
        <div
          className="absolute left-1/2 top-1/2 w-[500px] lg:w-[900px] h-[300px] lg:h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full z-0 pointer-events-none"
          style={{
            opacity: 0.2,
            background:
              "radial-gradient(50% 50% at 50% 50%, #B228C9 0%, rgba(178, 40, 201, 0) 100%)",
            filter: "blur(62.4762px)",
          }}
        />

        {/* Outer Ring */}
        <div className="absolute w-[360px] h-[360px] lg:w-[800px] lg:h-[800px] rounded-full border-[2px] border-pink-400/50 z-0" />
        <Orbit
          radiusMobile={180}
          radiusDesktop={400}
          duration={30}
          items={users.slice(0, 5)}
        />

        {/* Inner Ring */}
        <div className="absolute w-[255px] h-[255px] lg:w-[550px] lg:h-[550px] rounded-full border-[2px] border-pink-400/50 z-0" />
        <Orbit
          radiusMobile={127.5}
          radiusDesktop={275}
          duration={20}
          items={users.slice(3, 7)}
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-10 w-full lg:h-[300px] h-[150px]"
          style={{
            background:
              "linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Center Content */}
        <div className="relative z-0 text-center max-w-[230px] lg:max-w-md px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-[18px] lg:text-[36px] text-center font-bold text-gray-900 leading-[18px] lg:leading-[45px]">
              Stop Wasting Time on <br className="block" />
              Unqualified Candidates
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1 }}
          >
            <p className="mt-2 lg:mt-3 text-center text-gray-600 text-[14px] lg:text-[18px] leading-[14px] lg:leading-normal">
              Start building high-performing teams with Hireninjas. Let's build
              your team the smart way.
            </p>
          </motion.div>

          <div className="mt-4 lg:mt-6 lg:flex flex-col lg:flex-row items-center justify-center gap-2 lg:gap-4 hidden">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1 }}
            >
              <Button
                onClick={() =>
                  window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")
                }
                className="w-fit lg:w-auto h-[32px] lg:h-12 px-[15px] lg:px-[26px] py-[7px] lg:py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg flex items-center justify-center gap-2"
              >
                <CalendarIcon className="w-[18px] lg:w-5 h-[18px] lg:h-5" />
                <span className="font-medium text-white text-[9px] lg:text-[14px]">
                  Hire Talent Now
                </span>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1 }}
            >
              <Button
                onClick={() =>
                  window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")
                }
                variant="outline"
                className="w-fit lg:w-auto h-[32px] lg:h-12 px-[15px] lg:px-[26px] py-[7px] lg:py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206] hover:text-white flex items-center justify-center gap-2"
              >
                <PhoneIcon className="w-[18px] lg:w-5 h-[18px] lg:h-5" />
                <span className="font-medium text-[9px] lg:text-[14px]">
                  Talk to an Expert
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="relative flex items-center justify-center  lg:w-full h-[200px] overflow-hidden lg:hidden">
        <div className="min-w-[327px] absolute flex flex-col lg:flex-row items-center justify-center gap-4 z-0 lg:hidden ">
          <div className="flex w-[90%] lg:w-auto lg:flex-row flex-col gap-3">
            <Button
              onClick={() =>
                window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")
              }
              className="h-[44px] lg:h-12 px-[20px] lg:px-[26px] py-[12px] lg:py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg"
            >
              <CalendarIcon className="w-[18px] lg:w-5 h-[18px] lg:h-5" />
              <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-[14px] lg:text-base tracking-[-0.28px] lg:tracking-[-0.32px] leading-4 whitespace-nowrap">
                Hire Talent Now
              </span>
            </Button>

            <Button
              onClick={() =>
                window.open("https://wa.me/message/2VBXBTVBF4V7O1", "_blank")
              }
              variant="outline"
              className="group h-[44px] lg:h-12 px-[20px] lg:px-[26px] py-[12px] lg:py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206]"
            >
              <PhoneIcon className="w-[18px] lg:w-5 h-[18px] lg:h-5" />
              <span className="font-satoshi font-bold text-black text-[14px] lg:text-base tracking-[-0.28px] lg:tracking-[-0.32px] leading-4 whitespace-nowrap group-hover:text-white transition-colors">
                Talk to an Expert
              </span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default OrbitCandidates;
