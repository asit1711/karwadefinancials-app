import {
  Ban,
  Bed,
  Calendar,
  ChartLine,
  CircleMinus,
  Coins,
  FileText,
  Gauge,
  Hospital,
  Hourglass,
  KeyRound,
  Layers,
  LogOut,
  Percent,
  ReceiptIndianRupee,
  Shield,
  Target,
  TriangleAlert,
  UserCheck,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceKey } from "./navigation";

export type Faq = { question: string; answer: string };
type TitledText = { title: string; text: string };

export type Service = {
  key: ServiceKey;
  slug: string;
  name: string;
  /** Shown instead of `name` where the service itself still needs confirming. */
  displayName?: string;
  metaDescription: string;
  whatsappMessage: string;
  /** Homepage card. */
  cardText: string;
  /** Services page: the situation that leads here, and the summary row. */
  situation: string;
  summary: string;
  tags: string[];
  linkLabel: string;
  /** Service page. */
  title: string;
  lead: string;
  definition: string;
  audienceTitle: string;
  audience: TitledText[];
  checksLead: string;
  checks: { icon: LucideIcon; title: string; text: string; ask: string }[];
  guide: {
    title: string;
    note: string;
    columns: { title: string; subtitle: string; steps: string[] }[];
  };
  enquirySteps: TitledText[];
  faqTitle: string;
  faqs: Faq[];
  role: string[];
  talkTitle: string;
};

const insurerOptions = "We explain how policies from {{insurers}} differ on the six points above.";
const insuranceRole = ["{{irdai}}", "{{insuranceNotice}} {{policyNotice}}"];

export const services: Service[] = [
  {
    key: "life",
    slug: "life-insurance",
    name: "Life Insurance",
    metaDescription:
      "Life insurance explained in plain words: how much cover to ask about, how long it should last and what a policy leaves out. Based in Nagpur.",
    whatsappMessage: "Hello, I would like to ask about life insurance.",
    cardText: "Help protect the people who depend on your income.",
    situation: "My family depends on my income",
    summary: "Money for the people you name if you die while the policy is active.",
    tags: ["Cover amount", "Policy term", "Nominees"],
    linkLabel: "About life insurance",
    title: "Life insurance for the people who depend on you",
    lead: "Work out how much cover to ask about, how long it should last and what the policy leaves out.",
    definition:
      "Life insurance pays the people you name a set amount if you die while the policy is active, in return for a regular premium.",
    audienceTitle: "Who may want to look at it",
    audience: [
      { title: "Parents with young children", text: "Fees and everyday costs carry on, even when an income stops." },
      { title: "People with a home loan", text: "The EMIs don't stop. Cover can help the family keep the house." },
      { title: "Couples living on one income", text: "One salary often pays for the rent, the food and the savings." },
      { title: "Business owners", text: "Family money and business loans are often tied together." },
    ],
    checksLead:
      "Two policies with the same cover amount can still be very different. Here are six points to compare, with a question to ask about each.",
    checks: [
      {
        icon: Wallet,
        title: "Cover amount",
        text: "What your family would receive, also called the sum assured.",
        ask: "Would this pay off our loans and cover daily costs?",
      },
      {
        icon: Hourglass,
        title: "Policy term",
        text: "How long the cover lasts.",
        ask: "Will it last until the loan is paid and the children earn?",
      },
      {
        icon: Coins,
        title: "Premium",
        text: "What you pay, how often and for how many years.",
        ask: "What happens if I miss a payment?",
      },
      {
        icon: Ban,
        title: "Exclusions",
        text: "Situations in which the policy won't pay, including some in the first year.",
        ask: "What is not covered, and for how long?",
      },
      {
        icon: FileText,
        title: "What you tell the insurer",
        text: "Health, smoking, work and other policies all matter. Leaving something out can put a claim at risk.",
        ask: "Have I answered every question fully?",
      },
      {
        icon: UserCheck,
        title: "Nominee",
        text: "The person who receives the money.",
        ask: "Is the right person named, with the right details?",
      },
    ],
    guide: {
      title: "When you buy, and when your family claims",
      note: "Keep the policy where your family can find it. {{lifeClaimHelp}}",
      columns: [
        {
          title: "When you buy",
          subtitle: "The first few weeks matter",
          steps: [
            "Answer every health and lifestyle question truthfully.",
            "Check names, dates and the nominee when the policy arrives.",
            "Not right for you? You can usually return it within {{freeLook}}, less some charges.",
          ],
        },
        {
          title: "When your family claims",
          subtitle: "The nominee makes the claim",
          steps: [
            "The nominee tells the insurer as soon as they can.",
            "They send the claim form, the death certificate and the policy papers.",
            "The insurer checks the claim and decides.",
          ],
        },
      ],
    },
    enquirySteps: [
      {
        title: "Tell us who depends on you",
        text: "Your age, your family, any loans and the policies you already have. Please don't send medical reports.",
      },
      { title: "Go through the options", text: insurerOptions },
      { title: "Take your time", text: "Read the policy wording, ask more questions, then decide." },
    ],
    faqTitle: "Common questions about life cover",
    faqs: [
      {
        question: "How much cover do I need?",
        answer:
          "Add up what your family would need for daily costs, loans and plans such as education. Then take away your savings and any cover you already have. We can go through it with you.",
      },
      {
        question: "What is the difference between term insurance and a savings plan?",
        answer:
          "Term insurance usually pays only if you die during the term, so it costs less for the same cover. A savings plan can also pay at the end, but the premium is usually much higher.",
      },
      {
        question: "Is the cover from my job enough?",
        answer:
          "It helps, but it usually ends when you leave. The amount may also be small next to what your family would need.",
      },
      {
        question: "Do I have to say that I smoke?",
        answer: "Yes. The premium is usually higher, but hiding it can lead to a rejected claim.",
      },
    ],
    role: insuranceRole,
    talkTitle: "Have a question about life cover?",
  },
  {
    key: "health",
    slug: "health-insurance",
    name: "Health Insurance",
    metaDescription:
      "Understand health insurance before you choose: waiting periods, exclusions, room limits, co-payment and how claims work. Based in Nagpur.",
    whatsappMessage: "Hello, I would like to ask about health insurance.",
    cardText: "Understand cover for yourself and your family, including waiting periods and exclusions.",
    situation: "A hospital bill would hurt our savings",
    summary: "Help with hospital bills, up to a limit and on the terms of the policy.",
    tags: ["Family or individual", "Waiting periods", "Claims"],
    linkLabel: "About health insurance",
    title: "Health insurance for you and your family",
    lead: "Understand what a policy covers, what it leaves out and what to check before you choose.",
    definition:
      "Health insurance helps pay for hospital treatment, up to a set amount and on the policy's terms, in return for a regular premium.",
    audienceTitle: "Who may want to look at it",
    audience: [
      {
        title: "Families with no cover",
        text: "A single hospital stay can use up savings meant for something else.",
      },
      { title: "People covered through work", text: "That cover usually ends when the job does." },
      { title: "The self-employed", text: "There is no employer policy to fall back on." },
      { title: "Parents and older relatives", text: "Price, waiting periods and checks can change with age." },
    ],
    checksLead:
      "Two policies with a similar price can work very differently. These six points show you how, with a question to ask about each.",
    checks: [
      {
        icon: Wallet,
        title: "Sum insured",
        text: "The most the policy will pay in a policy year.",
        ask: "Would this cover a long hospital stay in our city?",
      },
      {
        icon: Hourglass,
        title: "Waiting periods",
        text: "Existing conditions and some treatments are covered only after a set time.",
        ask: "How long is the wait for conditions I already have?",
      },
      {
        icon: Ban,
        title: "Exclusions",
        text: "Treatments and costs the policy doesn't pay for.",
        ask: "What is never covered?",
      },
      {
        icon: Bed,
        title: "Room limits",
        text: "Some policies cap room rent. A costlier room can also reduce the rest of the claim.",
        ask: "Is there a cap, and how is it worked out?",
      },
      {
        icon: Percent,
        title: "Co-payment",
        text: "A share of each claim that you pay yourself.",
        ask: "Do I pay part of every claim?",
      },
      {
        icon: Hospital,
        title: "Network hospitals",
        text: "Where the insurer may settle the bill directly, if it approves the request.",
        ask: "Which hospitals near us are included?",
      },
    ],
    guide: {
      title: "How a claim works",
      note: "The insurer decides every claim. {{healthClaimHelp}}",
      columns: [
        {
          title: "Cashless",
          subtitle: "At a hospital in the insurer's network",
          steps: [
            "Show your health card at the hospital.",
            "The hospital asks the insurer to approve the treatment.",
            "If it agrees, the insurer pays the hospital for covered costs. You pay the rest.",
          ],
        },
        {
          title: "Reimbursement",
          subtitle: "When you pay the hospital first",
          steps: [
            "Tell the insurer, then pay the bill.",
            "Keep every bill, report and discharge paper.",
            "Send them to the insurer, which repays covered costs if it accepts the claim.",
          ],
        },
      ],
    },
    enquirySteps: [
      {
        title: "Tell us who needs cover",
        text: "Ages, where you live and any policies you already have. Please don't send medical reports.",
      },
      { title: "Go through the options", text: insurerOptions },
      { title: "Take your time", text: "Read the policy wording, ask more questions, then decide." },
    ],
    faqTitle: "Common questions about health cover",
    faqs: [
      {
        question: "Is the cover from my job enough?",
        answer:
          "It may be. Check how much it covers, whether your family is included, and what happens if you change jobs.",
      },
      {
        question: "Can I add my parents?",
        answer:
          "Often, yes. Some policies cover parents in the same plan and others need a separate one. Age and health can affect the price and terms.",
      },
      {
        question: "Are existing conditions covered?",
        answer:
          "Many policies cover them after a waiting period. Always tell the insurer about them when you apply, because leaving something out can lead to a rejected claim.",
      },
      {
        question: "Will every hospital bill be paid?",
        answer: "No. It depends on the policy's limits and exclusions, and on the insurer's decision.",
      },
    ],
    role: insuranceRole,
    talkTitle: "Have a question about health cover?",
  },
  {
    key: "motor",
    slug: "motor-insurance",
    name: "Motor Insurance",
    metaDescription:
      "Car and two-wheeler insurance in plain words: third-party and own damage cover, IDV, no-claim bonus and renewals. Based in Nagpur.",
    whatsappMessage: "Hello, I would like to ask about motor insurance.",
    cardText: "New policies and renewals for your car or two-wheeler.",
    situation: "My vehicle policy is about to end",
    summary: "The cover the law requires, plus cover for your own car or two-wheeler if you want it.",
    tags: ["Renewals", "Insured value", "Add-ons"],
    linkLabel: "About motor insurance",
    title: "Motor insurance for your car or two-wheeler",
    lead: "Whether it is a new policy or a renewal, see what the law requires, what it leaves out and what you can add.",
    definition:
      "Motor insurance covers harm your vehicle causes to others, which the law requires. It can also cover damage to the vehicle itself.",
    audienceTitle: "When it is worth a closer look",
    audience: [
      {
        title: "Your policy is about to end",
        text: "Driving without valid cover is an offence, and a long gap can cost you your no-claim bonus.",
      },
      {
        title: "You are buying new",
        text: "The policy offered at the showroom is one option. You can compare it with others.",
      },
      {
        title: "You are buying second-hand",
        text: "The insurance has to be moved into your name, as well as the registration.",
      },
      {
        title: "Your vehicle is getting older",
        text: "Own damage cover may matter less as its value falls. Third-party cover is still required.",
      },
    ],
    checksLead:
      "The cheapest renewal is sometimes the one that covers the least. Here are six points to compare, with a question to ask about each.",
    checks: [
      {
        icon: Shield,
        title: "Type of cover",
        text: "Third party covers harm to others. Own damage covers your vehicle.",
        ask: "Does this policy include own damage?",
      },
      {
        icon: Wallet,
        title: "Insured value (IDV)",
        text: "The most you would get if the vehicle is stolen or beyond repair. A lower figure cuts the premium and the payout.",
        ask: "Is this close to what it would sell for today?",
      },
      {
        icon: Percent,
        title: "No-claim bonus",
        text: "A discount on own damage cover for years without a claim.",
        ask: "Has my bonus been carried over correctly?",
      },
      {
        icon: CircleMinus,
        title: "Deductible",
        text: "The part of each claim that you pay yourself.",
        ask: "How much would I pay on a claim?",
      },
      {
        icon: Layers,
        title: "Add-ons",
        text: "Extras such as zero depreciation, engine cover or roadside help.",
        ask: "Which of these suits the age of my vehicle?",
      },
      {
        icon: Wrench,
        title: "Network garages",
        text: "Where the insurer may pay the garage directly, if it approves the repair.",
        ask: "Which garages near us are included?",
      },
    ],
    guide: {
      title: "At renewal, and after an accident",
      note: "The insurer decides every claim. {{motorHelp}}",
      columns: [
        {
          title: "Renewing on time",
          subtitle: "Before the old policy ends",
          steps: [
            "Check the expiry date, the insured value and your no-claim bonus.",
            "Compare what is covered, as well as the price.",
            "Renew before the old policy ends, so there is no gap.",
          ],
        },
        {
          title: "After an accident",
          subtitle: "Once everyone is safe",
          steps: [
            "Take photos and note the other vehicle's details.",
            "Tell the insurer soon. Tell the police too if someone is hurt or a vehicle is stolen.",
            "Wait for the insurer's inspection before you start repairs.",
          ],
        },
      ],
    },
    enquirySteps: [
      {
        title: "Share the basics",
        text: "The vehicle, its year, your city and the expiry date. You don't need to send documents through this website.",
      },
      { title: "Go through the options", text: insurerOptions },
      { title: "Renew or switch", text: "Decide when you are ready, ideally before the old policy ends." },
    ],
    faqTitle: "Common questions about motor cover",
    faqs: [
      {
        question: "Is third-party insurance compulsory?",
        answer:
          "Yes. The law requires it for vehicles used on public roads. It doesn't pay for damage to your own vehicle.",
      },
      {
        question: "My policy has already expired. What now?",
        answer:
          "Avoid driving until new cover starts. The insurer may want to inspect the vehicle first. {{bonusGap}}",
      },
      {
        question: "Can I keep my no-claim bonus if I switch insurer?",
        answer:
          "Usually, yes. The bonus belongs to you and not to the vehicle, so it can move with you. The new insurer will ask for proof.",
      },
      {
        question: "What is zero depreciation cover?",
        answer:
          "An add-on that pays for replaced parts without cutting the amount for age and wear. It has limits, and is usually offered for newer vehicles.",
      },
    ],
    role: insuranceRole,
    talkTitle: "Is your vehicle policy due for renewal?",
  },
  {
    key: "funds",
    slug: "mutual-funds",
    name: "Mutual Funds",
    metaDescription:
      "Mutual funds and SIPs explained before you invest: risk, yearly cost, exit loads and tax. Values can fall as well as rise. Based in Nagpur.",
    whatsappMessage: "Hello, I would like to ask about mutual funds.",
    cardText: "Learn how funds and SIPs work, and the market risks involved.",
    situation: "I want to put money aside each month",
    summary: "A way to invest small or large amounts. The value can fall as well as rise.",
    tags: ["Risk level", "SIPs", "Costs"],
    linkLabel: "About mutual funds",
    title: "Mutual funds, explained before you invest",
    lead: "Learn what a fund holds, what it costs and how its value can rise or fall.",
    definition:
      "A mutual fund pools money from many people and invests it in shares, bonds or both. Its value can go down as well as up.",
    audienceTitle: "What people save towards",
    audience: [
      {
        title: "A child's education",
        text: "You know roughly when the money is needed, which helps decide how much risk makes sense.",
      },
      {
        title: "Retirement",
        text: "Far away for some, close for others. The time you have changes the choice.",
      },
      {
        title: "A home or a big purchase",
        text: "Money you need soon is at more risk if prices fall just before you use it.",
      },
      { title: "Starting small", text: "Many funds accept small monthly amounts through a SIP." },
    ],
    checksLead:
      "A good past return is only one part of the picture. Here are six points to look at, with a question to ask about each.",
    checks: [
      {
        icon: Gauge,
        title: "Risk level",
        text: "Every scheme shows a riskometer, from low to very high.",
        ask: "Could I stay calm if this fell sharply?",
      },
      {
        icon: Target,
        title: "Goal and time",
        text: "When you will need the money matters as much as how much you invest.",
        ask: "What if I need it early?",
      },
      {
        icon: Percent,
        title: "Yearly cost",
        text: "The expense ratio is taken out of the fund each year.",
        ask: "What does this plan cost each year?",
      },
      {
        icon: LogOut,
        title: "Exit load",
        text: "A charge some funds take if you sell within a set time.",
        ask: "Is there a charge for leaving early?",
      },
      {
        icon: ChartLine,
        title: "Past performance",
        text: "It shows what happened before. It doesn't tell you what comes next.",
        ask: "How did it do in the bad years?",
      },
      {
        icon: ReceiptIndianRupee,
        title: "Tax",
        text: "Gains may be taxed. The rules depend on the fund and how long you hold it.",
        ask: "What should I check with my tax professional?",
      },
    ],
    guide: {
      title: "Two ways to put money in",
      note: "Both carry market risk. Neither one guarantees a profit.",
      columns: [
        {
          title: "SIP",
          subtitle: "A fixed amount, usually every month",
          steps: [
            "Choose an amount you can keep up.",
            "It is invested on the date you pick each month.",
            "You buy more units when prices are low and fewer when they are high. You can still lose money.",
          ],
        },
        {
          title: "Lump sum",
          subtitle: "One larger amount, all at once",
          steps: [
            "The full amount is invested on one day.",
            "From then on, its value moves with the market.",
            "A fall soon afterwards affects all of it.",
          ],
        },
      ],
    },
    enquirySteps: [
      { title: "Tell us your goal", text: "What it is for, when you need it and how you feel about ups and downs." },
      { title: "Go through the scheme papers", text: "We explain the risk level, the costs and the terms." },
      {
        title: "Complete KYC, then decide",
        text: "Identity checks go through the official process, never through this website.",
      },
    ],
    faqTitle: "Common questions about mutual funds",
    faqs: [
      {
        question: "Are returns guaranteed?",
        answer:
          "No. Mutual funds are subject to market risks. Their value can fall as well as rise, and past performance does not tell you what will happen next.",
      },
      {
        question: "Can I stop a SIP?",
        answer:
          "Usually, yes. You can stop future payments, and money already invested stays in the fund until you sell.",
      },
      { question: "How are you paid?", answer: "{{fundCommission}}" },
      {
        question: "How quickly can I get my money out?",
        answer:
          "Most open-ended funds pay within a few working days. Some, such as tax-saving (ELSS) funds, lock your money in for a set time.",
      },
    ],
    role: ["{{amfi}}", "{{fundNotice}}"],
    talkTitle: "Thinking about your first SIP?",
  },
  {
    key: "loans",
    slug: "loans",
    name: "Loans",
    displayName: "{{loans}}",
    metaDescription:
      "Home, business, personal and vehicle loans explained: interest, fees, tenure and early repayment. The lender decides every application.",
    whatsappMessage: "Hello, I would like to ask about a loan.",
    cardText: "Enquire about home, business, personal and vehicle loans, subject to the lender's approval.",
    situation: "I need to borrow for something big",
    summary: "Borrowing for a home, a business, personal costs or a vehicle. The lender decides.",
    tags: ["Full yearly cost", "Tenure", "Paperwork"],
    linkLabel: "About loans",
    title: "Loans, with the full cost in view",
    lead: "Understand the interest, the fees and the paperwork before you apply.",
    definition:
      "A loan gives you money now, which you repay with interest over an agreed time. The lender decides who qualifies and on what terms.",
    audienceTitle: "What people borrow for",
    audience: [
      { title: "{{loanHome}}", text: "Buying, building or improving a home." },
      { title: "{{loanBusiness}}", text: "Stock, equipment or day-to-day running costs." },
      {
        title: "{{loanPersonal}}",
        text: "Costs such as a wedding or medical bills. The interest is usually higher.",
      },
      { title: "{{loanVehicle}}", text: "A car, a two-wheeler or a commercial vehicle." },
    ],
    checksLead:
      "The advertised rate is only part of what you pay. Here are six points to compare, with a question to ask about each.",
    checks: [
      {
        icon: Percent,
        title: "Interest rate",
        text: "A fixed rate stays the same for an agreed time. A floating rate can go up or down.",
        ask: "Is it fixed or floating, and what could change it?",
      },
      {
        icon: ReceiptIndianRupee,
        title: "Fees",
        text: "Processing, legal and valuation charges add to the cost.",
        ask: "What is the yearly cost with all charges included?",
      },
      {
        icon: Calendar,
        title: "Tenure",
        text: "A longer loan means smaller EMIs and more interest in total.",
        ask: "How much will I repay altogether?",
      },
      {
        icon: Wallet,
        title: "EMI",
        text: "The amount you pay every month.",
        ask: "Could I still pay this if my income dropped?",
      },
      {
        icon: KeyRound,
        title: "Repaying early",
        text: "Some loans charge for this. The rules differ for fixed and floating rates.",
        ask: "Is there a charge if I repay early?",
      },
      {
        icon: TriangleAlert,
        title: "Late payments",
        text: "They add charges and can hurt your credit score. With a secured loan, you could lose the property or vehicle.",
        ask: "What happens if I pay late?",
      },
    ],
    guide: {
      title: "Before you apply, and before you sign",
      note: "The lender makes every decision, including the rate.",
      columns: [
        {
          title: "Before you apply",
          subtitle: "A little preparation helps",
          steps: [
            "Check your credit report for mistakes.",
            "Work out an EMI you could still pay in a bad month.",
            "Gather proof of income, identity and address. Please don't send it through this website.",
          ],
        },
        {
          title: "Before you sign",
          subtitle: "Once a lender makes an offer",
          steps: [
            "Ask for the Key Facts Statement. It shows the yearly cost with charges included.",
            "Compare it with at least one other offer.",
            "Read the agreement in full, and never sign a blank form.",
          ],
        },
      ],
    },
    enquirySteps: [
      {
        title: "Tell us what it's for",
        text: "The amount, the purpose and roughly how long you would need to repay it.",
      },
      {
        title: "See what lenders ask for",
        text: "We explain the usual terms and paperwork from {{lenders}}.",
      },
      {
        title: "The lender decides",
        text: "It checks your application and sets the amount, the rate and the terms.",
      },
    ],
    faqTitle: "Common questions about loans",
    faqs: [
      {
        question: "Can you guarantee approval?",
        answer: "No. The lender decides after checking your income, credit history and documents.",
      },
      {
        question: "What do lenders usually look at?",
        answer:
          "Your income, existing EMIs, credit score and work or business history. For some loans they also check the property or vehicle.",
      },
      {
        question: "Can I repay early without a charge?",
        answer: "{{earlyRepayment}} Check the Key Facts Statement before you sign.",
      },
      { question: "Do I pay you a fee?", answer: "{{loanFee}}" },
    ],
    role: ["{{lenderRole}}", "{{loanNotice}}"],
    talkTitle: "Thinking about a loan?",
  },
];

export const notSureMessage = "Hello, I would like to talk about what I need. I am not sure where to start.";
