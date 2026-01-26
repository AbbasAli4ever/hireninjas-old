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
    answer: "",
  },
  {
    id: "item-3",
    question: "What makes HireNinja's talent different?",
    answer: "",
  },
  {
    id: "item-4",
    question: "Can I hire internationally without opening a local entity?",
    answer: "",
  },
  {
    id: "item-5",
    question: "What roles does HireNinja specialize in?",
    answer: "",
  },
  {
    id: "item-6",
    question: "How does pricing work?",
    answer: "",
  },
];

export const FAQSection = () => {
  return (
    <section className="flex flex-col w-full max-w-[1121px] mx-auto items-start gap-6 lg:gap-12 p-6 lg:p-12 relative bg-[white] rounded-[20px] lg:rounded-[30px]">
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
            <AccordionTrigger className="px-4 lg:px-6 py-2.5 lg:py-3 bg-[#f0f0f0] rounded-lg flex items-center justify-between w-full hover:no-underline data-[state=open]:bg-style data-[state=open]:text-white [&[data-state=open]>span]:text-white">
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
