import { Clock, FileText, Lock, MessagesSquare, Phone, Search, User } from "lucide-react";

export const planRows = [
  { key: "life", title: "Life cover", question: "Who depends on your income?" },
  { key: "health", title: "Health cover", question: "Is everyone in the family covered?" },
  { key: "motor", title: "Motor", question: "When is your renewal due?" },
  { key: "funds", title: "Mutual funds", question: "What are you saving for?" },
] as const;

export const steps = [
  {
    icon: MessagesSquare,
    title: "Tell us what you need",
    text: "Share your goals, your family's needs and what you already have in place.",
  },
  {
    icon: Search,
    title: "Look at the options",
    text: "We talk through relevant products and what each one is for.",
  },
  {
    icon: FileText,
    title: "Understand the details",
    text: "Costs, terms, exclusions and risks, explained before you decide.",
  },
  { icon: Phone, title: "Stay in touch", text: "{{followUp}}" },
];

export const expectations = [
  {
    icon: Clock,
    title: "No pressure",
    text: "Take your time, talk to your family and come back with questions.",
  },
  {
    icon: MessagesSquare,
    title: "Straight answers",
    text: "We'll tell you what a product doesn't cover, as well as what it does.",
  },
  {
    icon: User,
    title: "A real person",
    text: "Speak to someone in Nagpur by phone, on WhatsApp or {{atOffice}}.",
  },
  {
    icon: Lock,
    title: "Your details stay safe",
    text: "We never ask for Aadhaar, PAN or bank details through this website.",
  },
];

export const homeFaqs = [
  { question: "Is there a charge for the first conversation?", answer: "No, {{firstFree}}." },
  {
    question: "Are mutual fund returns guaranteed?",
    answer: "No. Mutual funds are subject to market risks, and their value can fall as well as rise.",
  },
  {
    question: "Can you guarantee a claim or loan will be approved?",
    answer: "No. The insurer or lender decides. We can explain what they usually ask for.",
  },
  {
    question: "What should I have ready?",
    answer:
      "A rough idea of your goals and the policies you already have. Please don't send ID, bank or medical documents through this website.",
  },
];
