/** A paragraph, or a list of points. */
export type LegalBlock = string | string[];
export type LegalSection = { title: string; blocks: LegalBlock[] };
export type LegalDocument = {
  name: string;
  title: string;
  lead: string;
  inShort: string[];
  sections: LegalSection[];
};

export const privacyPolicy: LegalDocument = {
  name: "Privacy Policy",
  title: "How we use your details",
  lead: "This page explains what we collect through this website, why we need it and the choices you have.",
  inShort: [
    "We only ask for what we need to reply to you.",
    "We never ask for Aadhaar, PAN, bank or medical details through this website.",
    "You can ask us to correct or delete your details.",
  ],
  sections: [
    {
      title: "Who we are",
      blocks: ['{{businessName}}, {{address}}. In this policy, "we" means this business.'],
    },
    {
      title: "What we collect",
      blocks: [
        "When you send an enquiry, you give us:",
        [
          "Your name and phone number",
          "Your email address, if you add it",
          "The service you are asking about and how you want to be contacted",
          "Anything you write in the message",
        ],
        "Please leave out ID numbers, bank details and medical information. If you send them by mistake, we will delete them.",
      ],
    },
    {
      title: "Why we use it",
      blocks: [
        "We use your details to reply to your enquiry and to talk about the service you asked about. We ask for your consent before you send the form. We do not use your details for anything else unless you agree to it.",
      ],
    },
    {
      title: "Who sees it",
      blocks: [
        "{{privacyStorage}}",
        "We share your details with an insurer, fund company or lender only if you ask us to go ahead with them.",
        "{{privacyProviders}}",
      ],
    },
    {
      title: "How long we keep it",
      blocks: [
        "{{privacyRetention}} After that we delete them, unless you have become a client or the law requires us to keep records.",
      ],
    },
    {
      title: "Your choices",
      blocks: [
        "You can ask us to:",
        [
          "Show you the details we hold about you",
          "Correct or update them",
          "Delete them",
          "Stop contacting you, by withdrawing your consent",
        ],
        "Withdrawing consent is as simple as giving it. Send a message or call us, and tell us what you would like.",
      ],
    },
    { title: "Cookies", blocks: ["{{privacyCookies}}"] },
    {
      title: "WhatsApp, maps and other websites",
      blocks: [
        "Links to WhatsApp, Google Maps and other websites take you to services run by other companies. Their own privacy policies apply there.",
      ],
    },
    {
      title: "Questions and complaints",
      blocks: [
        "Contact {{privacyContact}} on {{phone}} or at {{email}}. We will reply within {{privacyReply}}.",
        "{{privacyBoard}}",
      ],
    },
    {
      title: "Changes to this policy",
      blocks: ["If we change this policy, we will update this page and the date at the top."],
    },
  ],
};

export const disclaimer: LegalDocument = {
  name: "Disclaimer",
  title: "What this website can and cannot tell you",
  lead: "The information here helps you ask better questions. It is not a personal recommendation or an offer.",
  inShort: [
    "The information here is general.",
    "Insurers and lenders make their own decisions.",
    "Mutual fund values can fall as well as rise.",
  ],
  sections: [
    {
      title: "General information only",
      blocks: [
        "The pages on this website explain how products usually work. They do not take your own situation into account, so please do not rely on them alone when you make a decision. For tax or legal questions, speak to a qualified professional.",
      ],
    },
    {
      title: "Insurance",
      blocks: [
        "{{insuranceNotice}}",
        "The policy wording sets out what is covered, the limits and the exclusions. Read it carefully before you buy. The insurer decides whether to issue a policy and whether to pay a claim.",
      ],
    },
    {
      title: "Mutual funds",
      blocks: [
        "{{fundNotice}}",
        "Past performance does not show what will happen in the future. We do not promise or guarantee any return.",
      ],
    },
    {
      title: "Loans",
      blocks: [
        "{{loanNotice}}",
        "The lender decides the amount, rate, fees and length of the loan. Sending an enquiry does not mean a loan will be approved.",
      ],
    },
    { title: "How we are paid", blocks: ["{{howPaid}}"] },
    {
      title: "Our registrations",
      blocks: [["Insurance: {{irdai}}", "Mutual funds: {{amfi}}", "Loans: {{lenderRole}}"]],
    },
    {
      title: "Links to other websites",
      blocks: [
        "We link to some other websites, including those of regulators. We do not run them and are not responsible for what they publish.",
      ],
    },
    {
      title: "Keeping this up to date",
      blocks: [
        "Rules, taxes and product terms change. We review these pages from time to time, but please check the current position before you act.",
      ],
    },
  ],
};
