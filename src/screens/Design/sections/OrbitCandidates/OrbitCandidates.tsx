"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";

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
  radius,
  duration,
  items,
}: {
  radius: number;
  duration: number;
  items: typeof users;
}) => {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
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
                translate(${radius}px)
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
  );
};

const OrbitCandidates = () => {
  return (
    <section className="relative flex items-center justify-center w-full h-[1000px] bg-gradient-to-br from-pink-50 to-purple-50 overflow-hidden">
      
      {/* Radial Glow Background */}
      <div
        className="absolute left-1/2 top-1/2 w-[900px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full z-0 pointer-events-none"
        style={{
          opacity: 0.2,
          background:
            "radial-gradient(50% 50% at 50% 50%, #B228C9 0%, rgba(178, 40, 201, 0) 100%)",
          filter: "blur(62.4762px)",
        }}
      />

      {/* Outer Ring */}
      <div className="absolute w-[800px] h-[800px] rounded-full border-[2px] border-pink-400/50 z-10" />
      <Orbit radius={400} duration={30} items={users.slice(0, 5)} />

      {/* Inner Ring */}
      <div className="absolute w-[550px] h-[550px] rounded-full border-[2px] border-pink-400/50 z-10" />
      <Orbit radius={270} duration={20} items={users.slice(3, 7)} />

      {/* Center Content */}
      <div className="relative z-30 text-center max-w-md">
        <h1 className="text-[36px] text-center font-bold text-gray-900 leading-[45px]">
          Stop Wasting Time on <br />
          Unqualified Candidates
        </h1>

        <p className="mt-3 text-center text-gray-600 text-[18px]">
          Start building high-performing teams with Hireniñas.
          Let’s build your team the smart way.
        </p>

        <div className="mt-6 flex items-center justify-center gap-4">
          <Button className="h-12 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            <span className="font-medium text-white text-[13px]">
              Hire Talent Now
            </span>
          </Button>

          <Button
            variant="outline"
            className="h-12 px-[26px] py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206] hover:text-white flex items-center gap-2"
          >
            <PhoneIcon className="w-5 h-5" />
            <span className="font-medium text-[13px]">
              Talk to an Expert
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OrbitCandidates;
