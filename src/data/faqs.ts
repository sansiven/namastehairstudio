export type Faq = {
  question: string;
  answer: string;
};

// Placeholder answers. Replace with the studio's real policies.
export const faqs: Faq[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "Send a request through the form on the Contact page, or call us. Online booking is coming soon.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Please give us at least [NUMBER] hours notice if you need to change or cancel, so we can offer the time to someone else.",
  },
  {
    question: "How long will my appointment take?",
    answer:
      "A cut usually takes about [TIME]. Colour services take longer, and we will give you an estimate when you book.",
  },
  {
    question: "Do I need a patch test before colour?",
    answer:
      "For new colour clients we recommend a patch test at least 48 hours before your appointment. Ask us when you book.",
  },
  {
    question: "Which products do you use?",
    answer:
      "We use professional products chosen for quality and gentleness. [PRODUCT BRANDS] are available to take home.",
  },
  {
    question: "Do you cut children's hair?",
    answer:
      "Yes. We offer patient, comfortable cuts for children and seniors.",
  },
  {
    question: "How can I pay?",
    answer: "We accept [PAYMENT METHODS].",
  },
  {
    question: "Is there parking nearby?",
    answer: "[PARKING AND DIRECTIONS]",
  },
];
