import Image from "next/image";
import { CalendarIcon, PhoneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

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
    position: "top-0 left-px",
  },
  {
    text: "Hi Ricky, \nI am Anjal. I'm a UI/UX Designer at SwiftNine. I have a feeling we may have some very interesting work that you may be interested in full-time opportunities?",
    time: "08:34 AM",
    isOwn: false,
    position: "top-[66px] left-px",
  },
  {
    text: "Hi Markus, Thank you for offering me the posistion . I appreciate yout willingners to discuss the details of the position with me and give me to consider your offer.",
    time: "11:12 AM",
    isOwn: true,
    position: "top-[205px] left-[39px]",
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
    <section className="flex flex-col max-w-[1540px] mx-auto items-center pt-[100px] pb-2.5 px-0 relative bg-white">
      <div className="flex-col items-start gap-4 px-40 py-0 self-stretch w-full flex-[0_0_auto] flex relative">
        <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] tracking-[-0.40px] leading-[44px]">
          What We Do
        </h2>

        <p className="relative max-w-[686px] opacity-70 [font-family:'Satoshi-Medium',Helvetica] font-medium text-style text-lg tracking-[-0.18px] leading-[22px]">
          From recruitment to payroll to compliance,
          <br />
          Hireninjas is your one-stop global hiring partner.
        </p>
      </div>

      <div className="relative self-stretch w-full overflow-hidden">
        <div className="relative w-full bg-white overflow-hidden py-12">
          <div className="absolute top-[calc(50.00%_+_54px)] left-[calc(50.00%_+_120px)] w-[400px] h-[400px] bg-[#000ad6] rounded-[200px] blur-[262.5px] opacity-10" />

          <Tabs
            defaultValue="global-talent"
            className="w-full max-w-[1120px] mx-auto"
          >
            <TabsList className="flex w-full items-center px-[8px] py-[25px] bg-[#f2f2f2] rounded-[555px] shadow-[0px_0px_1px_#001d5717,0px_0px_1px_#001d570d,0px_0px_1px_#001d5703,0px_0px_1px_transparent]">
              <TabsTrigger
                value="global-talent"
                className="flex h-[42px] items-center py-[10px] justify-center gap-2 px-[24px] flex-1 bg-[#ffffff99] rounded-[555px] overflow-hidden border-2 border-solid border-white backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] data-[state=active]:bg-[#ffffff99] data-[state=active]:text-[#bf344e] data-[state=inactive]:bg-transparent"
              >
                <span className="font-satoshi font-medium text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Global Talent Acquisition
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="hire-pay"
                className="flex items-center justify-center gap-2.5 px-5 py-4 flex-1 rounded-[5555px] data-[state=active]:bg-[#ffffff99] data-[state=active]:text-[#bf344e] data-[state=inactive]:bg-transparent"
              >
                <span className="font-satoshi font-bold text-style text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Hire & Pay, Without Local Entities
                </span>
              </TabsTrigger>

              <TabsTrigger
                value="payroll"
                className="flex items-center justify-center gap-2.5 px-5 py-4 flex-1 rounded-[5555px] data-[state=active]:bg-[#ffffff99] data-[state=active]:text-[#bf344e] data-[state=inactive]:bg-transparent"
              >
                <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Payroll & EOR
                </span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="global-talent" className="mt-[58px]">
              <div className="flex w-full max-w-[1120px] mx-auto items-start justify-between gap-8">
                <div className="flex flex-col w-full max-w-[509px] items-start gap-8">
                  <div className="flex flex-col items-start gap-2 w-full">
                    <h3 className="w-full text-x-11-0e-3c text-[28px] leading-8 [font-family:'Satoshi-Bold',Helvetica] font-bold tracking-[0]">
                      Global Talent Acquisition
                    </h3>

                    <p className="w-full opacity-70 [font-family:'Satoshi-Regular',Helvetica] font-normal text-x-11-0e-3c leading-[22.4px] text-sm tracking-[0]">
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
                              className="flex-1 items-center px-4 py-2 bg-white rounded-lg border border-solid border-[#ffeff2] gap-2 h-auto"
                            >
                              <Image
                                className="w-6 h-6"
                                alt={category.label}
                                src={category.icon}
                                width={24}
                                height={24}
                              />
                              <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-[#170205] text-base tracking-[-0.48px] leading-[17.1px] whitespace-nowrap">
                                {category.label}
                              </span>
                            </Badge>
                          ))}
                      </div>
                    ))}
                  </div>

                  <div className="flex w-full lg:w-auto lg:flex-row flex-col gap-3">
                    <Button className="h-12 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg ">
                      <CalendarIcon className="w-5 h-5" />
                      <span className="[font-family:'Satoshi-Bold',Helvetica] font-medium text-white text-base tracking-[-0.32px] leading-4 whitespace-nowrap">
                        Hire Talent Now
                      </span>
                    </Button>

                    <Button
                      variant="outline"
                      className="group h-12 px-[26px] py-3.5 border-[#170206] border-2 rounded-lg hover:bg-[#170206]">
                      {/* <PhoneIcon className="w-5 h-5" /> */}
                      <span className="font-satoshi font-medium text-black text-base tracking-[-0.32px] leading-4 whitespace-nowrap group-hover:text-white transition-colors">
                        Hire Remote Teams
                      </span>
                    </Button>
                  </div>
                </div>

                <div className="relative w-full max-w-[586.1px] h-[461px]">
                  <Card className="absolute top-0 left-0 w-[267px] h-[461px] bg-neutral-10 rounded-[20.57px] overflow-hidden border-[0.86px] border-solid border-[#ececec] shadow-[3.43px_3.43px_47.99px_#00000014]">
                    <CardContent className="p-0 h-full flex items-center">
                      <div className="mt-[0.3px] h-[397.86px] ml-[20.6px] w-[225.41px] relative overflow-hidden">
                        {chatMessages.map((message, index) => (
                          <div
                            key={index}
                            className={`absolute ${message.position} flex`}
                          >
                            <div
                              className={`inline-flex flex-col gap-[5.23px] ${message.isOwn ? "items-end" : "items-start"
                                }`}
                            >
                              <div
                                className={`inline-flex items-start gap-[6.54px] p-[10.28px] rounded-[20.57px] ${message.isOwn
                                    ? "bg-[#2d82ff]"
                                    : "bg-white border-[0.65px] border-solid border-[#ececec]"
                                  }`}
                              >
                                <p
                                  className={`max-w-[166.07px] [font-family:'BDO_Grotesk-Regular',Helvetica] font-normal text-[10.3px] tracking-[-0.10px] leading-[14.4px] ${message.isOwn
                                      ? "text-white"
                                      : "text-neutral-700"
                                    }`}
                                >
                                  {message.text}
                                </p>
                              </div>

                              <div
                                className={`inline-flex items-start gap-[2.62px] ${message.isOwn ? "justify-end" : ""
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

                  <Card className="absolute top-0 left-72 w-[298px] h-[461px] bg-neutral-40 rounded-[20.57px] overflow-hidden">
                    <CardContent className="p-0 relative h-full">
                      <Image
                        className="absolute top-0 left-[calc(50.00%_-_149px)] object-cover"
                        alt="Man deaf disabled"
                        src="/man-deaf-disabled-using-laptop-computer-online-video-conference-.png"
                        width={298}
                        height={461}
                      />

                      <div className="inline-flex items-center gap-[13.71px] p-[13.71px] absolute top-[361px] left-[calc(50.00%_-_128px)] bg-neutral-10 rounded-[17.14px]">
                        <Image
                          alt="Featured icon"
                          src="/featured-icon.svg"
                          width={45}
                          height={45}
                        />

                        <div className="inline-flex flex-col items-start gap-[3.43px]">
                          <h4 className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-neutral-90 text-xs tracking-[0] leading-[18.0px] whitespace-nowrap">
                            Successfully applied for a job
                          </h4>

                          <p className="w-[169.66px] [font-family:'Satoshi-Regular',Helvetica] font-normal text-[#333333] text-[10.3px] tracking-[0] leading-[15.4px]">
                            Your application is now being carefully reviewed by
                            our team.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="hire-pay" className="mt-[58px]">
              <div className="flex w-full max-w-[1120px] mx-auto items-center justify-between gap-9">
                {/* LEFT CONTENT */}
                <div className="flex flex-col w-full max-w-[509px] items-start gap-6">
                  <h3 className=" text-[28px] font-bold">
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
                        <span className="text-[14px] font-semibold">{item}</span>
                      </li>
                    ))}
                  </ul>

                   <Button className="h-12 w-fit px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    <span className="font-medium text-white text-[13px]">
                      Hire Talent Now
                    </span>
                  </Button>
                </div>

                {/* RIGHT IMAGE CARD */}
                <div className="relative w-full max-w-[586.1px] h-[461px]">
                  <Card className="h-full overflow-hidden rounded-[20px]">
                    <Image
                      src="/tab-2.svg"
                      alt="Hire and Pay"
                      fill
                      className="object-cover"
                    />
                  </Card>

                  {/* STAT OVERLAY */}
                  <div className="absolute bottom-6 flex flex-col gap-2 left-6 bg-white rounded-xl shadow-lg px-6 py-3">
                    <Image
                      src="/place.svg"
                      alt="Hire and Pay"
                     width={40}
                          height={40}
                      className="object-cover"
                    />
                    <p className="text-xs text-[#808D9E]">Engagement</p>
                    <p className="text-2xl font-bold">20k</p>
                    <p className="text-xs text-[#808D9E] font-medium"><span className=" text-green-600 pr-1">37.8%</span>this week </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="payroll" className="mt-[58px]">
              <div className="flex w-full max-w-[1120px] mx-auto items-center justify-between gap-8">
                {/* LEFT IMAGE */}
                <div className="relative w-full max-w-[586.1px] h-[461px]">
                  <Card className="h-full overflow-hidden rounded-[20px]">
                    <Image
                      src="/tab-3.svg"
                      alt="Payroll and EOR"
                      fill
                      className="object-cover"
                    />
                  </Card>
                </div>

                {/* RIGHT CONTENT */}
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
   <span className="text-[14px] font-semibold">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className=" text-[16px] leading-8 font-bold">
                    All under one powerful system.
                  </h3>


                  <Button className="h-12 w-fit px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#D76F83] rounded-lg flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    <span className="font-medium text-white text-[13px]">
                      Hire Talent Now
                    </span>
                  </Button>
                </div>
              </div>
            </TabsContent>    
          </Tabs>
        </div>
      </div>
    </section>
  );
};
