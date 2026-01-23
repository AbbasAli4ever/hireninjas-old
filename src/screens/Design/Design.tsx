import Image from "next/image";
import { CalendarIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FeaturesHighlightSection } from "./sections/FeaturesHighlightSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { HeroContentSection } from "./sections/HeroContentSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { StatisticsSection } from "./sections/StatisticsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";
import { NavBarSection } from "./sections/NavBarSection/NavBarSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { SliderSection } from "./sections/SliderSection/SliderSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import OrbitCandidates from "./sections/OrbitCandidates/OrbitCandidates";

// const roleBadges = [
//   {
//     icon: "/dev-1.svg",
//     label: "Developers",
//     bgColor: "bg-[#cad9df]",
//     textColor: "text-[#333333]",
//   },
//   {
//     icon: "/copy-writter.svg",
//     label: "Developers",
//     bgColor: "bg-[#d3eedd]",
//     textColor: "text-[#1c492d]",
//   },
//   {
//     icon: "/designer-1.svg",
//     label: "Designer",
//     bgColor: "bg-[#ececec]",
//     textColor: "text-[#333333]",
//   },
//   {
//     icon: "/user.svg",
//     label: "Product Manager",
//     bgColor: "bg-[#ead5e1]",
//     textColor: "text-[#442235]",
//   },
// ];

// const companyLogos = [
//   {
//     logomark: "/logomark-4.svg",
//     logotype: "/logotype-7.svg",
//     logomarkWidth: "w-[25.88%]",
//     logotypeWidth: "w-[66.99%]",
//     logotypeHeight: "h-[45.50%]",
//     logotypeTop: "top-[26.02%]",
//     logotypeLeft: "left-[32.58%]",
//     width: "w-[113.14px]",
//   },
//   {
//     logomark: "/logomark.svg",
//     logotype: "/logotype-1.svg",
//     logomarkWidth: "w-[22.75%]",
//     logotypeWidth: "w-[69.48%]",
//     logotypeHeight: "h-[60.52%]",
//     logotypeTop: "top-[25.59%]",
//     logotypeLeft: "left-[30.34%]",
//     width: "w-[111.15px]",
//   },
//   {
//     logomark: "/logomark-2.svg",
//     logotype: "/logotype.svg",
//     logomarkWidth: "w-[22.22%]",
//     logotypeWidth: "w-[72.68%]",
//     logotypeHeight: "h-[42.41%]",
//     logotypeTop: "top-[29.18%]",
//     logotypeLeft: "left-[27.24%]",
//     width: "w-[131.78px]",
//   },
//   {
//     logomark: null,
//     logotype: "/logotype-2.svg",
//     logomarkWidth: "w-[26.51%]",
//     logotypeWidth: "w-[66.81%]",
//     logotypeHeight: "h-[57.94%]",
//     logotypeTop: "top-[25.65%]",
//     logotypeLeft: "left-[32.96%]",
//     width: "w-[110.48px]",
//     hasCustomLogomark: true,
//   },
//   {
//     logomark: "/logomark-1.svg",
//     logotype: "/logotype-4.svg",
//     logomarkWidth: "w-[24.18%]",
//     logotypeWidth: "w-[69.43%]",
//     logotypeHeight: "h-[44.13%]",
//     logotypeTop: "top-[26.89%]",
//     logotypeLeft: "left-[30.15%]",
//     width: "w-[121.13px]",
//   },
// ];

// const regions = ["North America", "Europe", "MENA", "Asia"];

// const navLinks = [
//   { label: "Home", href: "#" },
//   { label: "Why Us", href: "#why-us" },
//   { label: "Our Service", href: "#services" },
//   { label: "FAQ", href: "#faq" },
// ];

export const Design = (): JSX.Element => {
  return (
    // <div className="relative w-full min-h-screen bg-[#fff9fa] overflow-hidden">
    //   Decorative gradient blurs
    //   {/* <div className="absolute top-[407px] left-0 w-[608px] h-[424px] rounded-[304px/212px] blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,1)_0%,rgba(178,40,201,0)_100%)] opacity-[0.03] pointer-events-none" />
    //   <div className="absolute top-[7044px] left-[777px] w-[686px] h-[318px] bg-[#fceae8] rounded-[343px/159px] blur-[62.48px] opacity-20 pointer-events-none" />
    //   <div className="absolute top-[6963px] left-[-390px] w-[1648px] h-[318px] rounded-[824px/159px] blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,1)_0%,rgba(178,40,201,0)_100%)] opacity-20 pointer-events-none" />
    //   <div className="absolute top-[6291px] left-[-21px] w-[686px] h-[318px] rounded-[343px/159px] blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,1)_0%,rgba(178,40,201,0)_100%)] opacity-20 pointer-events-none" />
    //   <div className="absolute top-[6963px] left-[953px] w-[861px] h-[286px] rounded-[430.5px/143px] blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,1)_0%,rgba(229,68,114,0)_100%)] opacity-20 pointer-events-none" />
    //   <div className="absolute top-[7446px] left-[calc(50%_-_408px)] w-[817px] h-[363px] pointer-events-none">
    //     <div className="absolute top-[33px] left-0 w-[608px] h-[330px] rounded-[304.19px/164.97px] blur-[48.59px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(178,40,201,0.3)_0%,rgba(178,40,201,0)_100%)] opacity-40" />
    //     <div className="absolute top-0 left-[328px] w-[488px] h-[297px] rounded-[244.22px/148.56px] blur-[48.59px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,0.5)_0%,rgba(229,68,114,0)_100%)] opacity-40" />
    //   </div>
    //   <div className="absolute top-[364px] left-[522px] w-[628px] h-[382px] rounded-[314px/191px] opacity-5 blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,1)_0%,rgba(229,68,114,0)_100%)] pointer-events-none" />
    //   <div className="absolute top-[4772px] left-[579px] w-[861px] h-[286px] rounded-[430.5px/143px] opacity-10 blur-[62.48px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(227,128,37,1)_0%,rgba(229,68,114,0)_100%)] pointer-events-none" /> */}

    //   {/* Fixed Navigation Header */}
    //   {/* <header className="flex w-full items-center justify-between px-40 py-2.5 fixed top-0 left-0 bg-style z-50">
    //     <div className="flex flex-col w-[179px] items-start justify-end gap-1.5">
    //       <div className="relative w-[102px] h-[41px]">
    //         <Image
    //           className="absolute top-[calc(50%_-_20px)] left-0"
    //           alt="Hireninjas Logo"
    //           src="/image-2-1.png"
    //           width={102}
    //           height={40}
    //         />
    //       </div>
    //     </div>

    //     <nav className="inline-flex items-center gap-8">
    //       {navLinks.map((link) => (
    //         <a
    //           key={link.label}
    //           href={link.href}
    //           className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[-0.32px] hover:opacity-80 transition-opacity"
    //         >
    //           {link.label}
    //         </a>
    //       ))}
    //     </nav>

    //     <div className="relative">
    //       <Button className="h-11 gap-2 px-[26px] py-3.5 bg-[#bf344e] hover:bg-[#a02d42] rounded-lg">
    //         <CalendarIcon className="w-5 h-5" />
    //         <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-white text-base tracking-[-0.32px] leading-4 whitespace-nowrap">
    //           Hire Talent Now
    //         </span>
    //       </Button>
    //     </div>
    //   </header> */}

    //   {/* Animated role badges marquee */}
    //   {/* <div className="absolute top-[977px] left-[637px] w-[851px] h-[42px] flex justify-end overflow-hidden">
    //     <div
    //       className="w-[1750px] -mr-6 flex animate-marquee"
    //       style={{ "--duration": "20s" } as React.CSSProperties}
    //     >
    //       {[...Array(2)].map((_, groupIndex) => (
    //         <div
    //           key={groupIndex}
    //           className="inline-flex w-[875px] h-[42px] items-center gap-6"
    //         >
    //           {roleBadges.map((badge, index) => (
    //             <Badge
    //               key={`${groupIndex}-${index}`}
    //               variant="secondary"
    //               className={`inline-flex items-center gap-2 px-4 py-2 ${badge.bgColor} rounded-[555px] hover:opacity-90 transition-opacity`}
    //             >
    //               <Image
    //                 className="w-6 h-6"
    //                 alt={badge.label}
    //                 src={badge.icon}
    //                 width={24}
    //                 height={24}
    //               />
    //               <span
    //                 className={`${badge.textColor} [font-family:'Satoshi-Bold',Helvetica] font-bold text-2xl tracking-[0] leading-[26.4px] whitespace-nowrap`}
    //               >
    //                 {badge.label}
    //               </span>
    //             </Badge>
    //           ))}
    //         </div>
    //       ))}
    //     </div>
    //   </div> */}

    //   {/* Main content sections */}
    //   <HeaderSection />
    //   {/* <HeroContentSection />
    //   <HowItWorksSection />
    //   <WhyChooseUsSection />
    //   <FeaturesHighlightSection />
    //   <TestimonialsSection />
    //   <ServicesOverviewSection />
    //   <HeroBannerSection />
    //   <StatisticsSection />
    //   <CandidateEngagementSection />
    //   <FAQSection /> */}

    //   {/* White blur overlays */}
    //   {/* <div className="absolute top-[2776px] left-[-387px] w-[2044px] h-[146px] bg-white rounded-[1022px/73px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[3605px] left-[-219px] w-[1708px] h-[146px] bg-white rounded-[854px/73px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[2277px] left-[-219px] w-[1708px] h-[146px] bg-white rounded-[854px/73px] blur-[47px] pointer-events-none" />
    //   <div className="absolute top-[1577px] left-[-219px] w-[1708px] h-[146px] bg-white rounded-[854px/73px] blur-[47px] pointer-events-none" />
    //   <div className="absolute top-[5064px] left-[-219px] w-[1708px] h-[146px] bg-white rounded-[854px/73px] blur-[47px] pointer-events-none" />
    //   <div className="absolute top-[790px] left-[-944px] w-[3439px] h-[198px] bg-white rounded-[1719.5px/99px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[1482px] left-[-944px] w-[3439px] h-[198px] bg-white rounded-[1719.5px/99px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[1893px] left-[calc(50%_-_978px)] w-[1956px] h-[65px] bg-white rounded-[978px/32.5px] blur-[47px] pointer-events-none" />
    //   <div className="absolute top-[2796px] left-[calc(50%_-_978px)] w-[1956px] h-[65px] bg-white rounded-[978px/32.5px] blur-[47px] pointer-events-none" />
    //   <div className="absolute top-[2858px] left-[calc(50%_-_1697px)] w-[3439px] h-[104px] bg-white rounded-[1719.5px/52px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[1898px] left-[calc(50%_-_1697px)] w-[3439px] h-[104px] bg-white rounded-[1719.5px/52px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[4596px] left-[calc(50%_-_1697px)] w-[3439px] h-[104px] bg-white rounded-[1719.5px/52px] blur-[67px] pointer-events-none" />
    //   <div className="absolute top-[1612px] left-[calc(50%_-_1903px)] w-[3439px] h-[98px] bg-white rounded-[1719.5px/49px] blur-[67px] pointer-events-none" /> */}

    //   {/* Decorative SVG dividers */}
    //   {/* <Image
    //     className="absolute top-[2922px] left-0"
    //     alt="Decorative divider"
    //     src="/svg-1.svg"
    //     width={1439}
    //     height={70}
    //   />
    //   <Image
    //     className="absolute top-[3525px] left-0"
    //     alt="Decorative divider"
    //     src="/svg.svg"
    //     width={1439}
    //     height={70}
    //   /> */}

    //   {/* Decorative illustration */}
    //   {/* <div className="flex flex-col w-[1120px] items-start gap-[6.22px] p-[62.22px] absolute top-[7233px] left-40 pointer-events-none">
    //     <div className="flex-col h-[385.78px] items-center justify-center gap-[43.56px] self-stretch w-full rounded-[24.89px] flex relative">
    //       <Image
    //         className="absolute top-[calc(50%_-_255px)] left-[calc(50%_-_255px)]"
    //         alt="Decorative ellipse"
    //         src="/ellipse-5.svg"
    //         width={510}
    //         height={510}
    //       />
    //       <Image
    //         className="absolute top-[calc(50%_-_395px)] left-[calc(50%_-_394px)]"
    //         alt="Decorative ellipse"
    //         src="/ellipse-5.svg"
    //         width={790}
    //         height={790}
    //       />
    //       <Image
    //         className="absolute top-[-135px] left-[105px]"
    //         alt="Illustration"
    //         src="/group-12.png"
    //         width={788}
    //         height={627}
    //       />
    //       <Image
    //         className="relative self-stretch w-full h-[390.44px]"
    //         alt="Frame decoration"
    //         src="/frame-11.svg"
    //         width={995}
    //         height={390}
    //       />
    //     </div>
    //   </div> */}

    //   {/* Trust section with animated regions */}
    //   {/* <div className="flex flex-col w-[491px] items-center gap-2 absolute top-[935px] left-40">
    //     <div className="flex items-center gap-2 w-full">
    //       <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-2xl text-center tracking-[0] leading-[26.4px] whitespace-nowrap">
    //         Tech companies across
    //       </span>
    //       <div className="relative w-40 h-[26px] overflow-hidden">
    //         <div
    //           className="flex flex-col w-[168px] items-start gap-[13px] -left-1 animate-marquee-vertical"
    //           style={{ "--duration": "8s" } as React.CSSProperties}
    //         >
    //           {regions.map((region, index) => (
    //             <span
    //               key={index}
    //               className="[font-family:'Inter_Display-Bold',Helvetica] font-bold text-[#bf344e] text-2xl text-center tracking-[0] leading-[26.4px]"
    //             >
    //               {region}
    //             </span>
    //           ))}
    //         </div>
    //       </div>
    //       <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-2xl text-center tracking-[0] leading-[26.4px] whitespace-nowrap">
    //         trust
    //       </span>
    //     </div>
    //     <p className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-2xl tracking-[0] leading-[26.4px] text-center">
    //       Hireninjas to build high-performing teams
    //     </p>
    //   </div> */}

    //   {/* Company logos marquee */}
    //   {/* <div className="absolute top-[922px] left-[637px] w-[811px] h-8 flex overflow-hidden">
    //     <div
    //       className="w-[1673px] flex gap-[31px] animate-marquee"
    //       style={{ "--duration": "30s" } as React.CSSProperties}
    //     >
    //       {[...Array(2)].map((_, groupIndex) => (
    //         <div
    //           key={groupIndex}
    //           className="flex w-[821px] h-[31.95px] items-center gap-14"
    //         >
    //           {companyLogos.map((logo, index) => (
    //             <div
    //               key={`${groupIndex}-${index}`}
    //               className={`${logo.width} relative h-[31.95px]`}
    //             >
    //               {logo.hasCustomLogomark ? (
    //                 <div
    //                   className={`${logo.logomarkWidth} top-[4.17%] left-0 rounded-[14.64px] border-2 border-solid border-[#170206] absolute h-[91.67%]`}
    //                 >
    //                   <div className="rotate-45 absolute w-[59.09%] h-full top-0 left-[20.45%] rounded-[8.65px/14.64px] border-2 border-solid border-[#170206]" />
    //                   <div className="-rotate-45 absolute w-[59.09%] h-full top-0 left-[20.45%] rounded-[8.65px/14.64px] border-2 border-solid border-[#170206]" />
    //                 </div>
    //               ) : (
    //                 logo.logomark && (
    //                   <Image
    //                     className={`${logo.logomarkWidth} top-[4.17%] left-0 absolute h-[91.67%]`}
    //                     alt="Company logomark"
    //                     src={logo.logomark}
    //                     width={30}
    //                     height={29}
    //                   />
    //                 )
    //               )}
    //               <Image
    //                 className={`absolute ${logo.logotypeWidth} ${logo.logotypeHeight} ${logo.logotypeTop} ${logo.logotypeLeft}`}
    //                 alt="Company logotype"
    //                 src={logo.logotype}
    //                 width={80}
    //                 height={20}
    //               />
    //             </div>
    //           ))}
    //         </div>
    //       ))}
    //     </div>
    //   </div> */}

    //   {/* Gradient overlays for marquee fade effect */}
    //   {/* <div className="absolute top-[888px] left-[636px] w-[477px] h-[134px] bg-[linear-gradient(90deg,rgba(254,253,254,1)_20%,rgba(255,255,255,0)_100%)] pointer-events-none" />
    //   <div className="absolute top-[888px] right-0 w-[139px] h-[134px] rotate-180 bg-[linear-gradient(90deg,rgba(254,253,254,1)_20%,rgba(255,255,255,0)_100%)] pointer-events-none" />
    // */}
    // </div>
    <div className="bg-white w-full min-h-screen relative">
      <NavBarSection />
      <HeroSection />
      <SliderSection/>
      <HowItWorksSection />
      <WhyChooseUsSection />
      <FeaturesHighlightSection/>
      <TestimonialsSection />
      <HeroBannerSection />
      <StatisticsSection />
  
       
      <FAQSection />
           <HeroContentSection />
      
      <OrbitCandidates/>
      <FooterSection />
      
    </div>
  );
};
