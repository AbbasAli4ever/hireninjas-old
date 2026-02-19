"use client";
import Image from "next/image";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import "../../../../app/global.css";

const talentCategories = [
  { icon: "/dev.svg", label: "Software Engineering" },
  { icon: "/ai.svg", label: "AI & Data Science" },
  { icon: "/des.svg", label: "Product & Design" },
  { icon: "/cloud.svg", label: "DevOps & Cloud" },
  { icon: "/finance.svg", label: "Finance & Operations" },
  { icon: "/growth.svg", label: "Marketing & Growth" },
];

const chatMessages = [
  {
    text: "Good Morning",
    time: "08:34 AM",
    isOwn: false,
    position: "top-0 left-px ",
  },
  {
    text: "Hi Ricky, \nI am Anjal. I'm a UI/UX Designer at SwiftNine. I have a feeling we may have some very interesting work that you may be interested in full-time opportunities?",
    time: "08:34 AM",
    isOwn: false,
    position: "lg:top-[66px] top-[52px] left-px",
  },
  {
    text: "Hi Markus, Thank you for offering me the posistion. I appreciate your willingners to discuss the details of the position with me and give me to consider your offer.",
    time: "11:12 AM",
    isOwn: true,
    position: "top-[190px] lg:left-[39px] ",
  },
  {
    text: "Your welcome Samuel 👌. So what's you answer for my offer?",
    time: "11:39 AM",
    isOwn: false,
    position: "top-[331px] left-0",
  },
];

export const FeaturesHighlightSection = () => {
  return (
    <section
      id="ourservice"
      className="flex flex-col max-w-[1540px] mx-auto items-center lg:pt-[150px] pt-[70px] pb-2.5 px-0 relative bg-white"
    >
      <div className="flex-col items-start gap-4 lg:px-40 px-[23px] py-0 self-stretch w-full flex-[0_0_auto] flex relative">
        <h2 className="relative self-stretch mt-[-1.00px] font-dela font-normal text-style text-[20px] lg:text-[40px]  tracking-[-0.20px] lg:tracking-[-0.40px] lg:leading-[44px] leading-[22px]">
          What We Do
        </h2>

        <p className="relative max-w-[686px] opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-[16px] lg:text-lg tracking-[-0.16px] lg:tracking-[-0.18px] leading-[22px]">
          From recruitment to payroll to compliance,
          <br />
          Hireninjas is your one-stop global hiring partner.
        </p>
      </div>

      <div className="relative self-stretch w-full overflow-hidden">
        <div className="relative w-full bg-white overflow-hidden py-12">
          <Tabs
            defaultValue="global-talent"
            className="w-full max-w-[1120px] mx-auto"
          >
            <TabsList className="flex lg:max-w-full max-w-[350px] mx-auto items-center px-[6.5px] lg:px-[8px] py-[25px] bg-[#f2f2f2] rounded-[555px] shadow-[0px_0px_1px_#001d5717,0px_0px_1px_#001d570d,0px_0px_1px_#001d5703,0px_0px_1px_transparent] lg:overflow-hidden overflow-x-scroll overflow-y-hidden scrollbar-none">
              <TabsTrigger
                value="global-talent"
                className="flex  items-center justify-center gap-2.5 px-[18px] py-[9px] lg:flex-1 rounded-[5555px] data-[state=active]:border-[2px] data-[state=active]:border-white
                data-[state=active]:bg-[#ffffff99] data-[state=active]:text-[#bf344e] 
                data-[state=inactive]:bg-transparent data-[state=inactive]:text-black"
              >
                <span className="font-satoshi lg:font-bold font-[500px] text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Global Talent Acquisition
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="hire-pay"
                className="flex items-center justify-center gap-2.5 px-[18px] py-[9px] lg:flex-1 rounded-[5555px] data-[state=active]:border-[2px] data-[state=active]:border-white data-[state=active]:bg-[#ffffff99] data-[state=active]:text-[#bf344e] data-[state=inactive]:bg-transparent data-[state=inactive]:text-black"
              >
                <span className="font-satoshi lg:font-bold font-[500px] text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Hire & Pay, Without Local Entities
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="payroll"
                className="flex items-center justify-center gap-2.5 px-[18px] py-[9px] lg:flex-1 rounded-[5555px] data-[state=active]:border-[2px] data-[state=active]:border-white data-[state=active]:bg-[#ffffff99] data-[state=active]:text-[#bf344e] data-[state=inactive]:bg-transparent data-[state=inactive]:text-black"
              >
                <span className="[font-family:'Satoshi-Bold',Helvetica] lg:font-bold font-[500px] text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Payroll & EOR
                </span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="global-talent" className="mt-[58px]">
              <div className="flex lg:flex-row flex-col w-full max-w-[1120px] mx-auto items-start justify-between gap-8 ">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1 }}
                >
                  <div className="flex flex-col w-full max-w-[509px] items-start gap-8 lg:px-0 px-[20px] lg:pt-[50px]">
                    <div className="flex flex-col items-start gap-2 w-full ">
                      <h3 className="w-full text-[18px] lg:text-[28px] leading-[20.5px] lg:leading-8 font-satoshi font-bold tracking-[0]">
                        Global Talent Acquisition
                      </h3>

                      <p className="w-full opacity-70 font-satoshi font-normal text-[14px] leading-[22.4px] text-sm tracking-[0]">
                        HireNinja specializes in sourcing elite professionals
                        across:
                      </p>
                    </div>

                    <div className="flex flex-col w-full max-w-[445px] items-start gap-2">
                      {[0, 1, 2].map((rowIndex) => (
                        <div
                          key={rowIndex}
                          className="flex items-start gap-2 w-full"
                        >
                          {talentCategories
                            .slice(rowIndex * 2, rowIndex * 2 + 2)
                            .map((category, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="flex-1 items-center lg:px-4 py-2 pl:[16px] pr-[20px] min-w-[165px] bg-white rounded-lg border border-solid border-[#ffeff2] gap-2 h-auto"
                              >
                                <Image
                                  className="lg:w-6 lg:h-6 w-[14px] h-[14px]"
                                  alt={category.label}
                                  src={category.icon}
                                  width={24}
                                  height={24}
                                />
                                <span className="font-satoshi font-bold text-[#170205] text-[12px] lg:text-base lg:tracking-[-0.48px] tracking-[-0.36px]  lg:leading-[17.1px] leading-[12.84px] whitespace-nowrap">
                                  {category.label}
                                </span>
                              </Badge>
                            ))}
                        </div>
                      ))}
                    </div>

                    <div className="flex w-full lg:w-auto lg:flex-row flex-col gap-3">
                      <Button
                        className="h-12 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg "
                        onClick={() =>
                          window.open(
                            "https://wa.me/message/2VBXBTVBF4V7O1",
                            "_blank",
                          )
                        }
                      >
                        <CalendarIcon className="w-5 h-5 pointer-events-none" />
                        <span className="[font-family:'Satoshi-Bold',Helvetica] font-medium text-white text-base tracking-[-0.32px] leading-4 whitespace-nowrap pointer-events-none">
                          Hire Talent Now
                        </span>
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() =>
                          window.open(
                            "https://wa.me/message/2VBXBTVBF4V7O1",
                            "_blank",
                          )
                        }
                        className="group h-12 px-[26px] py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206]"
                      >
                        {/* <PhoneIcon className="w-5 h-5" /> */}
                        <span className="font-satoshi font-medium text-black text-base tracking-[-0.32px] leading-4 whitespace-nowrap group-hover:text-white transition-colors pointer-events-none">
                          Hire Remote Teams
                        </span>
                      </Button>
                    </div>
                  </div>
                </motion.div>

                <div className="relative w-full max-w-[586.1px] lg:h-[461px] h-[260px] lg:mx-0 mx-[23px] ">
                  <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.5 }}
                    className="absolute top-0 left-0 lg:w-[267px] lg:h-[461px] w-[155px] h-[295px]"
                  >
                    <Card className="absolute top-0 left-0 lg:w-[267px] lg:h-[461px] w-[155px] h-[295px] bg-neutral-10 lg:rounded-[20.57px] rounded-[13.158px] overflow-hidden border-[0.86px] border-solid border-[#ececec] shadow-[3.43px_3.43px_47.99px_#00000014]">
                      <CardContent className="p-0  h-full flex lg:items-center">
                        <div className="lg:mt-[0.3px] mt-[19.9px] h-[397.86px] lg:ml-[20.6px] mx-[10px] w-[225.41px] relative overflow-hidden">
                          {chatMessages.map((message, index) => (
                            <div
                              key={index}
                              className={`absolute ${message.position} flex`}
                            >
                              <div
                                className={`inline-flex flex-col gap-[5.23px] ${
                                  message.isOwn ? "items-end" : "items-start"
                                }`}
                              >
                                <div
                                  className={` inline-flex items-start gap-[4.183px] lg:gap-[6.54px] p-[6.58px] lg:p-[10.28px] rounded-[4px] lg:rounded-[20.57px]  ${
                                    message.isOwn
                                      ? "bg-[#2d82ff] "
                                      : "bg-white border-[0.65px] border-solid border-[#ececec] min-w-[132px] lg:min-w-0"
                                  }`}
                                >
                                  <p
                                    className={`max-w-[166.07px] [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[10.3px] tracking-[-0.10px] leading-[14.4px] ${
                                      message.isOwn
                                        ? "text-white"
                                        : "text-neutral-700"
                                    }`}
                                  >
                                    {message.text}
                                  </p>
                                </div>

                                <div
                                  className={`inline-flex items-start gap-[2.62px] ${
                                    message.isOwn ? "justify-end" : ""
                                  }`}
                                >
                                  {message.isOwn && (
                                    <Image
                                      alt="Check all"
                                      src="/bi-check-all.svg"
                                      width={14}
                                      height={14}
                                    />
                                  )}
                                  <span className="[font-family:'SF_Pro_Display-Medium',Helvetica] font-medium text-[#9e9e9e] text-[8.6px] tracking-[-0.09px] leading-[12.0px] whitespace-nowrap">
                                    {message.time}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.5 }}
                    className="absolute top-0 left-0 lg:w-[267px] lg:h-[461px] w-[155px] h-[295px]"
                  >
                    <Card className="absolute top-0 lg:left-72 left-[170px] lg:w-[298px] lg:h-[461px] h-[295px] w-[160px] bg-neutral-40 rounded-[20.57px] overflow-hidden">
                      <CardContent className="p-0 relative h-full">
                        <Image
                          className="absolute top-0 lg:left-[calc(50.00%_-_149px)] object-cover lg:w-[298px] lg:h-[461px] w-[180px] h-[295px]"
                          alt="Man deaf disabled"
                          src="/man-deaf-disabled-using-laptop-computer-online-video-conference-.png"
                          width={298}
                          height={461}
                        />

                        <div className="max-w-[150px] lg:max-w-[400px] inline-flex lg:items-center lg:gap-[13.71px] gap-[8.7px] lg:p-[13.71px] p-[4px] absolute lg:top-[361px] lg:eft-[calc(50.00%_-_128px)] top-[195px] left-[4px] bg-neutral-10 lg:rounded-[17.14px] rounded-[10.965px]">
                          <Image
                            alt="Featured icon"
                            src="/featured-icon.svg"
                            width={45}
                            height={45}
                            className="lg:w-[45px] lg:h-[45px] w-[24px] h-[24px]"
                          />

                          <div className="inline-flex flex-col items-start gap-[3.43px]">
                            <h4 className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-neutral-90 text-xs tracking-[0] leading-[18.0px] lg:whitespace-nowrap">
                              Successfully applied for a job
                            </h4>

                            <p className="lg:w-[169.66px] [font-family:'Satoshi-Regular',Helvetica] font-normal text-[#333333] text-[10.3px] tracking-[0] leading-[15.4px]">
                              Your application is now being carefully reviewed
                              by our team.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="hire-pay" className="mt-[58px]">
              <div className="flex lg:flex-row flex-col w-full max-w-[1120px] mx-auto items-center justify-between gap-9 lg:px-0 px-[23px]">
                {/* LEFT CONTENT */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1 }}
                >
                  <div className="flex flex-col w-full max-w-[509px] items-start gap-6">
                    <h3 className="w-full text-[18px] lg:text-[28px] leading-[20.5px] lg:leading-8 font-satoshi font-bold tracking-[0]">
                      Hire & Pay, Without Local Entities
                    </h3>

                    <p className="opacity-70 text-sm ">
                      Expand globally without legal headaches.
                    </p>
                    <h3 className=" text-[14px] font-semibold">
                      With HireNinja, you can
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {[
                        "Hire Full-Time Employees or Contractors",
                        "Pay Salaries in Multiple Currencies",
                        "Stay Compliant With Local Labor Laws",
                        "Manage Payroll, Benefits, Leaves & Attendance",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Image
                            src="/tick.svg"
                            alt="Tick"
                            width={23}
                            height={23}
                            className="mt-[2px]"
                          />
                          <span className="text-[14px] font-semibold">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      onClick={() =>
                        window.open(
                          "https://wa.me/message/2VBXBTVBF4V7O1",
                          "_blank",
                        )
                      }
                      className="h-12 lg:w-fit w-full px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg gap-2"
                    >
                      <CalendarIcon className="w-5 h-5 pointer-events-none" />
                      <span className="font-medium text-white text-[13px] pointer-events-none">
                        Hire Talent Now
                      </span>
                    </Button>
                  </div>
                </motion.div>

                {/* RIGHT IMAGE CARD */}

                <div className="relative w-full max-w-[586.1px] lg:h-[461px] h-[300px] lg:rounded-[20px] rounded-[13px]">
                  <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.5 }}
                    className="w-full h-full"
                  >
                    <Card className="w-full h-full  overflow-hidden">
                      <Image
                        src="/tab-2.svg"
                        alt="Hire and Pay"
                        fill
                        className="object-cover lg:rounded-[20px] rounded-[13px]"
                      />
                    </Card>
                  </motion.div>

                  {/* STAT OVERLAY */}
                  <div className="absolute   -bottom-5 flex flex-col sm:w-[208px] sm:h-[236px] gap-4 left-6 bg-white rounded-xl shadow-lg lg:px-6 px-[12px] py-3 backdrop-blur-md backdrop-blur-bottom">
                    <Image
                      src="/place.svg"
                      alt="Hire and Pay"
                      width={70}
                      height={70}
                      className="object-cover lg:w-[50px] lg:h-[50px] w-[30px] h-[30px]"
                    />
                    <p className="text-xs text-[#808D9E] font-satoshi font-bold text-[14px] leading-[20px] tracking-[-.5px]">
                      Engagement
                    </p>
                    <p className=" font-satoshi font-bold text-[48px] leading-[52px] tracking-[-2%]">
                      20k
                    </p>
                    <p className="font-satoshi font-bold text-[14px] leading-[20px] tracking-[-.5px] text-[#808D9E] opacity-50">
                      <span className=" text-green-600 pr-1">37.8%</span>this
                      week{" "}
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="payroll" className="mt-[58px]">
              <div className="flex lg:flex-row flex-col w-full max-w-[1120px] mx-auto items-center justify-between gap-8 px-[23px] lg:px-0">
                {/* LEFT IMAGE */}
                <div className="relative w-full max-w-[537.1px] lg:h-[461px] h-[282px]">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.5 }}
                    className="w-full h-full"
                  >
                    <Card className="h-full overflow-hidden ">
                      <Image
                        src="/image.png"
                        alt="Payroll and EOR"
                        fill
                        className="object-contain lg:rounded-[20px] rounded-[13px]"
                      />
                    </Card>
                  </motion.div>
                </div>

                {/* RIGHT CONTENT */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1 }}
                >
                  <div className="flex flex-col max-w-[520px] gap-6">
                    <h3 className=" text-[28px] leading-8 font-bold">
                      Payroll & Employer of Record (EOR)
                    </h3>

                    <p className="text-black font-medium text-[14px] ">
                      We manage:
                    </p>

                    <ul className="flex flex-col gap-3">
                      {[
                        "Payroll processing",
                        "Employment contracts",
                        "Onboarding & offboarding",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Image
                            src="/tick.svg"
                            alt="Tick"
                            width={23}
                            height={23}
                            className="mt-[2px]"
                          />
                          <span className="text-[14px] font-semibold">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <h3 className=" text-[16px] leading-8 font-bold">
                      All under one powerful system.
                    </h3>

                    <Button
                      onClick={() =>
                        window.open(
                          "https://wa.me/message/2VBXBTVBF4V7O1",
                          "_blank",
                        )
                      }
                      className="h-12 lg:w-fit w-full px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg gap-2"
                    >
                      <CalendarIcon className="w-5 h-5 " />
                      <span className="font-medium text-white text-[13px] ">
                        Hire Talent Now
                      </span>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};
