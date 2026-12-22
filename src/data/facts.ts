/**
 * Every detail on the website that the client (or a compliance or legal
 * reviewer) still has to confirm lives in this file, and nowhere else.
 *
 * To confirm a detail: correct `text` if needed, then set `status` to "confirmed".
 * To leave a detail out: set `status` to "hidden".
 *
 * While the site is in preview, anything marked "confirm" is shown in gold.
 * A live build (NEXT_PUBLIC_SITE_STATUS=live) fails until nothing is left to
 * confirm. `npm run check:launch` prints the list.
 *
 * Text in [square brackets] is a placeholder, so it must be replaced or hidden.
 * Copy elsewhere refers to a detail by its name, like this: {{phone}}
 */
export type FactStatus = "confirm" | "confirmed" | "hidden";
export type Fact = { text: string; status: FactStatus; ask: string };
type FactGroup = Record<string, Fact>;

const business = {
  brand: {
    text: "Karwade Financial",
    status: "confirm",
    ask: "Which name should the public see: Karwade Financial or Kfinsure?",
  },
  businessName: {
    text: "Karwade Financial and Insurance Service",
    status: "confirm",
    ask: "Is this the exact business name (Service, not Services)?",
  },
  founder: { text: "Chandrakant Karwade", status: "confirm", ask: "Is the founder's name spelled correctly?" },
  since: { text: "1986", status: "confirm", ask: "Is this the year the business started?" },
  founderStory: {
    text: "[Two or three sentences in Chandrakant Karwade's own words: why the business began, and what has stayed the same. Qualifications, if any.]",
    status: "confirm",
    ask: "Please send a short bio in the founder's own words, with any qualifications.",
  },
} satisfies FactGroup;

const contact = {
  phone: { text: "+91 98222 37375", status: "confirm", ask: "Is this the right number for calls?" },
  whatsapp: { text: "+91 98222 37375", status: "confirm", ask: "Is this the right number for WhatsApp?" },
  email: { text: "[Email to confirm]", status: "confirm", ask: "Which email address should the website show?" },
  address: {
    text: "National Indian Mutual Building, Mount Road, Sadar, Nagpur 440001",
    status: "confirm",
    ask: "Is the office address correct and complete?",
  },
  addressShort: { text: "Mount Road, Sadar, Nagpur", status: "confirm", ask: "Is this short form of the address right?" },
  hoursWeekdays: { text: "9 am to 6 pm", status: "confirm", ask: "Opening hours, Monday to Friday?" },
  hoursSaturday: { text: "10 am to 4 pm", status: "confirm", ask: "Opening hours on Saturday?" },
  hoursSunday: { text: "Closed", status: "confirm", ask: "Is the office closed on Sunday?" },
  replyTime: { text: "[Usual reply time]", status: "confirm", ask: "How soon do you usually reply to an enquiry?" },
  areas: { text: "[Areas served, to confirm]", status: "confirm", ask: "Do you work with people outside Nagpur?" },
  atOffice: { text: "at the office", status: "confirm", ask: "Can people come and speak to someone at the office?" },
  remoteHelp: {
    text: "No. We can talk by phone or on WhatsApp. You are also welcome to visit.",
    status: "confirm",
    ask: "Can everything start by phone or WhatsApp, without a visit?",
  },
} satisfies FactGroup;

const service = {
  firstFree: {
    text: "the first conversation is free",
    status: "confirm",
    ask: "Is the first conversation free of charge?",
  },
  followUp: {
    text: "Help with paperwork, renewals and questions along the way.",
    status: "confirm",
    ask: "Do you help clients with paperwork and renewals?",
  },
  afterSale: {
    text: "Renewals, changes and paperwork carry on after you sign. So do we.",
    status: "confirm",
    ask: "Do you stay in touch with clients after they buy?",
  },
  healthClaimHelp: {
    text: "We can explain the steps and the papers it asks for.",
    status: "confirm",
    ask: "Do you explain health claims and the papers needed?",
  },
  lifeClaimHelp: {
    text: "We can explain the papers the insurer asks for.",
    status: "confirm",
    ask: "Do you help families with the papers for a life claim?",
  },
  motorHelp: {
    text: "We can remind you about renewals and explain the claim papers.",
    status: "confirm",
    ask: "Do you send motor renewal reminders and explain claim papers?",
  },
  insurers: { text: "[insurers to confirm]", status: "confirm", ask: "Which insurers do you represent?" },
  loans: { text: "Loans", status: "confirm", ask: "Should loans stay on the website?" },
  loanHome: { text: "Home", status: "confirm", ask: "Do you handle home loans?" },
  loanBusiness: { text: "Business", status: "confirm", ask: "Do you handle business loans?" },
  loanPersonal: { text: "Personal", status: "confirm", ask: "Do you handle personal loans?" },
  loanVehicle: { text: "Vehicle", status: "confirm", ask: "Do you handle vehicle loans?" },
  lenders: { text: "[lenders to confirm]", status: "confirm", ask: "Which lenders do you work with?" },
} satisfies FactGroup;

const compliance = {
  irdai: {
    text: "[Type of agent or intermediary, IRDAI registration number and insurers represented]",
    status: "confirm",
    ask: "Insurance: type of agent or intermediary, IRDAI registration number and insurers represented?",
  },
  amfi: {
    text: "[AMFI-registered mutual fund distributor, ARN and validity date]",
    status: "confirm",
    ask: "Mutual funds: AMFI registration number (ARN) and validity date?",
  },
  lenderRole: {
    text: "[Lenders worked with, and in what role]",
    status: "confirm",
    ask: "Loans: which lenders, and in what role?",
  },
  registrationLine: {
    text: "[AMFI ARN and IRDAI registration details]",
    status: "confirm",
    ask: "Short registration line for the footer?",
  },
  insuranceNotice: {
    text: "Insurance is the subject matter of solicitation.",
    status: "confirm",
    ask: "Compliance: is this insurance notice right?",
  },
  policyNotice: {
    text: "Read the policy wording carefully before you buy.",
    status: "confirm",
    ask: "Compliance: is this policy notice right?",
  },
  fundNotice: {
    text: "Mutual fund investments are subject to market risks. Read all scheme-related documents carefully.",
    status: "confirm",
    ask: "Compliance: is this mutual fund notice right?",
  },
  loanNotice: {
    text: "Loans are subject to the lender's approval and terms.",
    status: "confirm",
    ask: "Compliance: is this loan notice right?",
  },
  freeLook: {
    text: "30 days",
    status: "confirm",
    ask: "Compliance: is the free-look period for new life and health policies still 30 days?",
  },
  bonusGap: {
    text: "A gap of more than 90 days usually means losing your no-claim bonus.",
    status: "confirm",
    ask: "Compliance: is the 90-day limit for the no-claim bonus still right?",
  },
  earlyRepayment: {
    text: "Often, yes, for floating-rate loans to individuals. Fixed-rate loans can still carry a charge.",
    status: "confirm",
    ask: "Compliance: is this summary of early repayment charges right?",
  },
  fundCommission: {
    text: "As a distributor, we receive commission from the fund company. It is part of the yearly cost of a regular plan. Direct plans do not include it, but you choose and manage them yourself.",
    status: "confirm",
    ask: "Is this how you are paid for mutual funds?",
  },
  loanFee: {
    text: "[How the business is paid for loan enquiries]",
    status: "confirm",
    ask: "How are you paid for loan enquiries?",
  },
  howPaid: {
    text: "We may receive commission from insurers, fund companies or lenders when you buy a product or take a loan through us.",
    status: "confirm",
    ask: "Compliance: is this summary of how you are paid right?",
  },
} satisfies FactGroup;

const legal = {
  legalReview: {
    text: "Draft, for legal review.",
    status: "confirm",
    ask: "Has a qualified person reviewed the Privacy Policy and Disclaimer? If so, set this to hidden.",
  },
  legalDate: { text: "[date]", status: "confirm", ask: "Date the Privacy Policy and Disclaimer were last updated?" },
  privacyStorage: {
    text: "Your enquiry is sent to our office by email. It is not stored on this website.",
    status: "confirm",
    ask: "Will enquiries only be emailed, and not stored anywhere else?",
  },
  privacyProviders: {
    text: "[Companies that host the website and deliver email, to confirm]",
    status: "confirm",
    ask: "Which companies host the website and deliver its email?",
  },
  privacyRetention: {
    text: "[Time enquiries are kept, to confirm]",
    status: "confirm",
    ask: "How long do you keep an enquiry?",
  },
  privacyCookies: {
    text: "This website does not use advertising or tracking cookies.",
    status: "confirm",
    ask: "Is it right that the website will have no advertising or tracking cookies?",
  },
  privacyContact: {
    text: "[name of the person responsible]",
    status: "confirm",
    ask: "Who answers privacy questions?",
  },
  privacyReply: {
    text: "[number of days]",
    status: "confirm",
    ask: "How many days do you need to answer a privacy request?",
  },
  privacyBoard: {
    text: "If you are not happy with our reply, you can complain to the Data Protection Board of India.",
    status: "confirm",
    ask: "Legal: is this complaints route right?",
  },
} satisfies FactGroup;

export const factGroups: Record<string, FactGroup> = {
  Business: business,
  Contact: contact,
  "Services offered": service,
  "Registrations and compliance": compliance,
  "Legal pages": legal,
};

const all = { ...business, ...contact, ...service, ...compliance, ...legal };
export type FactId = keyof typeof all;
export const facts: Record<FactId, Fact> = all;

/** Pictures the client still has to supply. Put the file in public/images, then fill in `src`, `width` and `height`. */
export type Asset = { src: string; width: number; height: number; alt: string; status: FactStatus; ask: string };

export const assets: Record<"logo" | "officePhoto" | "founderPhoto", Asset> = {
  logo: {
    src: "",
    width: 0,
    height: 0,
    alt: "Kfinsure – Karwade Financial and Insurance Service",
    status: "confirm",
    ask: "Please send the original Kfinsure logo file.",
  },
  officePhoto: {
    src: "",
    width: 0,
    height: 0,
    alt: "The office in Sadar, Nagpur",
    status: "confirm",
    ask: "Please send a photo of the office.",
  },
  founderPhoto: {
    src: "/images/founder.jpg",
    width: 864,
    height: 1315,
    alt: "Chandrakant Karwade, founder",
    status: "confirm",
    ask: "Can we use this portrait, or is there a better one?",
  },
};

export type OpenItem = { group: string; name: string; ask: string };

const isPlaceholder = (text: string) => text.trim() === "" || text.includes("[");

/** Everything that still stops the site from going live. */
export function openItems(): OpenItem[] {
  const open: OpenItem[] = [];
  for (const [group, items] of Object.entries(factGroups)) {
    for (const [name, fact] of Object.entries(items)) {
      if (fact.status === "confirm" || (fact.status === "confirmed" && isPlaceholder(fact.text))) {
        open.push({ group, name, ask: fact.ask });
      }
    }
  }
  for (const [name, asset] of Object.entries(assets)) {
    if (asset.status === "confirm" || (asset.status === "confirmed" && !asset.src)) {
      open.push({ group: "Pictures", name, ask: asset.ask });
    }
  }
  return open;
}
