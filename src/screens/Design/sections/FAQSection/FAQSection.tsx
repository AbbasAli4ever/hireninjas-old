import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    id: "item-1",
    question: "What is HireNinja?",
    answer:
      "HireNinja is a global hiring and workforce management partner that helps companies hire top 1% talent worldwide, fast, compliant, and without the complexity of traditional recruitment or setting up local entities.",
  },
  {
    id: "item-2",
    question: "How fast can I hire through HireNinja?",
    answer: "You receive a shortlist of pre-vetted, role-ready candidates within 3-5 working days. We eliminate long hiring cycles so you never lose great talent to delays.",
  },
  {
    id: "item-3",
    question: "What makes HireNinja's talent different?",
    answer: "Every candidate is carefully screened for skills, experience, and culture fit. We don’t send CVs in bulk, only highly qualified professionals who are ready to perform from day one.",
  },
  {
    id: "item-4",
    question: "Can I hire internationally without opening a local entity?",
    answer: "Yes. HireNinja supports hiring in 150+ countries. We manage contracts, payroll, compliance, allowing you to hire globally without operational headaches.",
  },
  {
    id: "item-5",
    question: "What roles does HireNinja specialize in?",
    answer: "We specialize in hiring for tech, SaaS, digital, marketing, and growth-focused roles, including engineering, AI & data, product, design, DevOps, and operations.",
  },
  {
    id: "item-6",
    question: "How does pricing work?",
    answer: "There are no upfront fees or retainers. You only pay once you’ve selected a candidate and they officially join your team, making hiring completely risk-free.",
  },
  {
    id: "item-7",
    question: "How is HireNinja different from recruitment agencies?",
    answer: "Unlike traditional providers, HireNinja combines precision hiring, dedicated human support, and fully managed systems. You get one partner, one point of contact, and a solution built for long-term growth, not just placements.",
  },
  {
    id: "item-8",
    question: "Will I get support after the hire?",
    answer: "Absolutely. Every client gets a dedicated Hiring Manager and HR Partner to ensure smooth onboarding, performance alignment, and long-term success.",
  },
  {
    id: "item-9",
    question: "How do I get started?",
    answer: "Simply share your requirements. We handle sourcing, screening, hiring, and compliance, so you can focus on scaling your business.",
  },
];

export const FAQSection = () => {
  return (
    <section id="faq" className="flex flex-col w-full max-w-[1121px] mx-auto items-start gap-6 lg:gap-12 p-6 lg:px-12 lg:py-[90px] relative bg-[white] rounded-[20px] lg:rounded-[30px]">
      <header className="inline-flex flex-col items-start gap-2 lg:gap-4 relative">
        <h2 className="relative w-fit [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[28px] lg:text-[40px] tracking-[-0.28px] lg:tracking-[-0.40px] leading-[32px] lg:leading-[44px]">
          FAQ&apos;s
        </h2>

        <p className="relative w-fit [font-family:'Satoshi-Medium',Helvetica] font-medium text-[#333333] text-[16px] lg:text-lg tracking-[-0.16px] lg:tracking-[-0.18px] leading-[20px] lg:leading-[22px]">
          We&apos;re happy to answer your questions
        </p>
      </header>

      <Accordion
        type="single"
        collapsible
        defaultValue="item-1"
        className="flex flex-col items-start gap-3 lg:gap-4 w-full"
      >
        {faqData.map((faq) => (
          <AccordionItem
            key={faq.id}
            value={faq.id}
            className="w-full border-none"
          >
            <AccordionTrigger className="px-4 lg:px-6 py-2.5 lg:py-3 bg-[#f0f0f0] rounded-lg flex items-center justify-between w-full hover:no-underline data-[state=open]:bg-style data-[state=open]:text-white [&[data-state=open]>span]:text-white 
            data-[state=open]:rounded-none
            data-[state=open]:rounded-t-lg
            [&[data-state=open]_svg]:text-white">
              <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-[14px] lg:text-base tracking-[0] leading-[18px] lg:leading-5 text-left data-[state=open]:text-white">
                {faq.question}
              </span>
            </AccordionTrigger>
            {faq.answer && (
              <AccordionContent className="px-4 lg:px-6 pb-2.5 lg:pb-3 pt-2 bg-style rounded-b-lg">
                <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#ffffffb2] text-[13px] lg:text-sm tracking-[0] leading-[18px] lg:leading-5">
                  {faq.answer}
                </p>
              </AccordionContent>
            )}
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
