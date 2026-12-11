import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { question: "How can I discuss my website?", answer: "Message us on WhatsApp at 07570 732244 for a free, no-obligation discussion about your business and website requirements. You can also email us or use the enquiry form." },
  { question: "When do I pay for my website?", answer: "We agree the price and scope before development begins. Once your website is complete, you can review it privately. The agreed development fee is payable after completion and approval, before public launch or handover." },
  { question: "Are domain registration and hosting included?", answer: "No. To keep our development prices affordable, customers pay for their own domain registration, renewals and hosting separately. We can help you choose and set up suitable services in your own account." },
  { question: "Do I have to pay monthly for my website?", answer: "There is no monthly development payment. Optional maintenance packages start at £9.99 per month and do not include domain or hosting fees. You can choose whether you need ongoing maintenance." },
  {
    question: "What services does Web Woven offer?",
    answer: "Web Woven specializes in web design services, web development services, and SEO optimization services. We create responsive, user-friendly, and mobile-friendly websites tailored to your business needs.",
  },
  {
    question: "How long does it take to complete a website project?",
    answer: "The timeline varies based on the complexity of the project. Most projects are completed within 1–4 weeks, depending on whether the website is simple or complex.",
  },
  {
    question: "Do you provide ongoing support after the website is live?",
    answer: "Yes. Optional maintenance is available from £9.99/month for Starter, £14.99/month for Business and £24.99/month for Premium. Hosting and domain costs are separate; maintenance scope is agreed before you subscribe.",
  },
  {
    question: "Can I request custom features for my website?",
    answer: "Absolutely! We specialize in custom web development to integrate unique features aligned with your business goals.",
  },
  {
    question: "What is the cost of your services?",
    answer: "Our one-off development packages start at £149 for Starter, £299 for Business and £499 for Premium. Domain, hosting and paid third-party services are separate. Optional maintenance starts at £9.99/month.",
  },
  {
    question: "Is the website optimized for mobile devices?",
    answer: "Yes, every website we create is fully responsive and optimized for mobile, tablet, and desktop.",
  },
];

const FAQSection=()=> <section className="ww-wrap ww-section ww-faq"><div><span className="ww-tag">03 / FAQ</span><h2>Good questions.<br/>Clear answers.</h2><p>Everything you need to know before starting your project.</p></div><Accordion type="single" collapsible>{faqs.map((faq,i)=><AccordionItem key={i} value={`item-${i}`} className="border-b border-white/10"><AccordionTrigger className="text-left text-base font-semibold py-5 hover:text-primary">{faq.question}</AccordionTrigger><AccordionContent className="text-[#b5b5b5] leading-relaxed">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section>;
export default FAQSection;
