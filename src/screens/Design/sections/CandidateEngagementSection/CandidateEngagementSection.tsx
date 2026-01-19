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

export const CandidateEngagementSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full max-w-[1121px] items-start gap-12 p-12 relative bg-white rounded-[30px]">
      <header className="inline-flex flex-col items-start gap-4 relative">
        <h2 className="relative w-fit [font-family:'Dela_Gothic_One',Helvetica] font-normal text-style text-[40px] tracking-[-0.40px] leading-[44px] whitespace-nowrap">
          FAQ&apos;s
        </h2>

        <p className="relative w-fit [font-family:'Satoshi-Medium',Helvetica] font-medium text-[#333333] text-lg tracking-[-0.18px] leading-[22px] whitespace-nowrap">
          We&apos;re happy to answer your questions
        </p>
      </header>

      <Accordion
        type="single"
        collapsible
        defaultValue="item-1"
        className="flex flex-col items-start gap-4 w-full"
      >
        {faqData.map((faq) => (
          <AccordionItem
            key={faq.id}
            value={faq.id}
            className="w-full border-none"
          >
            <AccordionTrigger className="px-6 py-3 bg-[#f0f0f0] rounded-lg flex items-center justify-between w-full hover:no-underline data-[state=open]:bg-style data-[state=open]:text-white [&[data-state=open]>span]:text-white">
              <span className="[font-family:'Satoshi-Bold',Helvetica] font-bold text-style text-base tracking-[0] leading-5 text-left data-[state=open]:text-white">
                {faq.question}
              </span>
            </AccordionTrigger>
            {faq.answer && (
              <AccordionContent className="px-6 pb-3 pt-2 bg-style rounded-b-lg">
                <p className="[font-family:'Satoshi-Regular',Helvetica] font-normal text-[#ffffffb2] text-sm tracking-[0] leading-5">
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
