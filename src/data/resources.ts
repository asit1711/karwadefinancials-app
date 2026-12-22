import { ChartLine, Landmark, Lock, MessagesSquare, Shield, type LucideIcon } from "lucide-react";
import type { Faq } from "./services";

export const topics: { id: string; title: string; icon: LucideIcon; faqs: Faq[] }[] = [
  {
    id: "getting-started",
    title: "Getting started",
    icon: MessagesSquare,
    faqs: [
      { question: "Is there a charge for the first conversation?", answer: "No, {{firstFree}}." },
      { question: "Do I need to visit the office?", answer: "{{remoteHelp}}" },
      { question: "Do you work with people outside Nagpur?", answer: "{{areas}}" },
      {
        question: "What should I have ready?",
        answer:
          "A rough idea of your goals and the policies you already have. Please don't send ID, bank or medical documents through this website.",
      },
    ],
  },
  {
    id: "insurance",
    title: "Insurance",
    icon: Shield,
    faqs: [
      {
        question: "Why do claims get rejected?",
        answer:
          "Common reasons are details left out of the application, a waiting period that has not ended, an exclusion or a policy that has lapsed. It is worth asking about all four before you buy.",
      },
      {
        question: "Can I return a policy I have just bought?",
        answer:
          "Usually, yes, for life and health policies. There is a free-look period, currently {{freeLook}}, in which you can return the policy and get your money back, less some charges.",
      },
      {
        question: "What happens if I miss a premium?",
        answer:
          "Many policies allow a short grace period. After that the cover can end, and starting again may mean new checks or a new waiting period.",
      },
      {
        question: "Is the cheapest policy good enough?",
        answer:
          "Sometimes. Compare the limits, waiting periods and exclusions first, because a lower price often means less cover.",
      },
    ],
  },
  {
    id: "mutual-funds",
    title: "Mutual funds",
    icon: ChartLine,
    faqs: [
      {
        question: "Is a SIP the same as a mutual fund?",
        answer:
          "No. A SIP is a way to invest a fixed amount regularly. The mutual fund is what you invest in.",
      },
      {
        question: "Are returns guaranteed?",
        answer: "No. Mutual funds are subject to market risks. Their value can fall as well as rise.",
      },
      {
        question: "What is KYC?",
        answer:
          "The identity check every investor has to complete. It goes through the official process, never through this website.",
      },
    ],
  },
  {
    id: "loans",
    title: "Loans",
    icon: Landmark,
    faqs: [
      {
        question: "Fixed or floating: what is the difference?",
        answer:
          "A fixed rate stays the same for an agreed time. A floating rate can go up or down, and so can your EMI or the length of the loan.",
      },
      {
        question: "What affects the rate I am offered?",
        answer: "Your income, credit score, the type of loan and the lender's own rules.",
      },
      {
        question: "How do I compare two loan offers?",
        answer:
          "Ask each lender for its Key Facts Statement and compare the yearly cost with charges included, not only the interest rate.",
      },
    ],
  },
  {
    id: "your-details",
    title: "Your details and safety",
    icon: Lock,
    faqs: [
      {
        question: "What happens to my enquiry?",
        answer: "We use it to reply to you. The [Privacy Policy](/privacy-policy) explains the rest.",
      },
      {
        question: "Should I send my Aadhaar or PAN?",
        answer: "Not through this website. We never ask for ID, bank or medical details here.",
      },
      {
        question: "Someone asked me for money in your name. What should I do?",
        answer: "Do not pay. End the call and ring us on the number on our [Contact page](/contact) to check.",
      },
    ],
  },
];

export const glossary = [
  { term: "Premium", meaning: "What you pay for an insurance policy." },
  { term: "Sum insured", meaning: "The most a policy will pay." },
  { term: "Nominee", meaning: "The person named to receive the money." },
  { term: "Exclusion", meaning: "Something the policy does not pay for." },
  { term: "IDV", meaning: "The insured value of your vehicle." },
  { term: "SIP", meaning: "A fixed amount invested regularly." },
  { term: "NAV", meaning: "The price of one unit of a fund." },
  { term: "Expense ratio", meaning: "The yearly cost taken out of a fund." },
  { term: "EMI", meaning: "The amount you repay on a loan each month." },
  { term: "Tenure", meaning: "How long you have to repay a loan." },
  { term: "Credit score", meaning: "A number lenders use to judge how you repay." },
  { term: "KYC", meaning: "Identity checks required by law." },
];

export const officialPlaces = [
  {
    title: "Insurance",
    text: "IRDAI regulates insurers and agents.",
    links: [
      { label: "Policyholder guides", href: "https://policyholder.gov.in" },
      { label: "Bima Bharosa complaints", href: "https://bimabharosa.irdai.gov.in" },
    ],
  },
  {
    title: "Mutual funds",
    text: "SEBI regulates funds. AMFI registers distributors.",
    links: [
      { label: "AMFI website", href: "https://www.amfiindia.com" },
      { label: "SCORES complaints", href: "https://scores.sebi.gov.in" },
    ],
  },
  {
    title: "Loans",
    text: "RBI regulates banks and lending companies.",
    links: [
      { label: "RBI website", href: "https://www.rbi.org.in" },
      { label: "RBI complaints", href: "https://cms.rbi.org.in" },
    ],
  },
];
