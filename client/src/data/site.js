import {
  FiTrendingUp, FiPercent, FiLayers, FiRepeat, FiUsers, FiShield, FiUmbrella, FiSun, FiSmile,
  FiHeart, FiActivity, FiPlusCircle, FiTruck, FiHome, FiBriefcase, FiTarget, FiBookOpen,
  FiFileText, FiRefreshCw, FiLifeBuoy,
} from 'react-icons/fi';

export const site = {
  name: 'Karwade Financial',
  since: 1986,
  phone: '+91 98222 37375',
  phoneHref: 'tel:+919822237375',
  whatsapp: 'https://wa.me/919822237375',
  email: 'info@karwadefinancial.com',
  addressLines: ['National Indian Mutual Building', 'Mount Road, Sadar', 'Nagpur, Maharashtra 440001'],
  hours: [
    ['Monday to Friday', '9:00 am to 6:00 pm'],
    ['Saturday', '10:00 am to 4:00 pm'],
    ['Sunday', 'Closed'],
  ],
  // Fill these in to show them in the footer disclaimer.
  arn: '',
  irdai: '',
};

export const categories = [
  { id: 'invest', label: 'Invest' },
  { id: 'life', label: 'Life cover' },
  { id: 'health', label: 'Health cover' },
  { id: 'general', label: 'General insurance' },
  { id: 'plan', label: 'Planning' },
];

export const services = [
  { cat: 'invest', icon: FiTrendingUp, title: 'Mutual Funds & SIP', text: 'Equity, debt and hybrid funds matched to your goal, started from as little as ₹500 a month.' },
  { cat: 'invest', icon: FiPercent, title: 'ELSS Tax-Saving Funds', text: 'Save tax under Section 80C while staying invested in equity, with a three-year lock-in.' },
  { cat: 'invest', icon: FiLayers, title: 'Lump Sum & STP', text: 'Put a bonus or maturity amount to work in stages instead of all at once.' },
  { cat: 'invest', icon: FiRepeat, title: 'SWP for Monthly Income', text: 'Turn a corpus into a regular monthly payout after you retire.' },
  { cat: 'invest', icon: FiUsers, title: 'P2P Lending', text: 'Peer-to-peer lending through LenDen Club for a measured slice of your portfolio.' },
  { cat: 'life', icon: FiShield, title: 'LIC Life Insurance', text: 'Endowment, money-back and whole-life plans from LIC, with help on premiums and maturity.' },
  { cat: 'life', icon: FiUmbrella, title: 'Term Insurance', text: 'A large cover for a small premium, so your family keeps its income if you are not there.' },
  { cat: 'life', icon: FiSun, title: 'Pension & Annuity Plans', text: 'A guaranteed income stream for the years after your salary stops.' },
  { cat: 'life', icon: FiSmile, title: 'Child Plans', text: 'Policies that pay out at the milestones: school, college and marriage.' },
  { cat: 'health', icon: FiHeart, title: 'Family Health Insurance', text: 'One floater policy for the whole family, so a hospital bill never touches your savings.' },
  { cat: 'health', icon: FiActivity, title: 'Senior Citizen Cover', text: 'Health policies built for parents, including cover for existing conditions after the waiting period.' },
  { cat: 'health', icon: FiPlusCircle, title: 'Top-up & Critical Illness', text: 'Raise your cover at low cost, or add a lump sum that pays on a serious diagnosis.' },
  { cat: 'general', icon: FiTruck, title: 'Motor Insurance', text: 'Car and two-wheeler policies, renewed on time and claimed without the runaround.' },
  { cat: 'general', icon: FiHome, title: 'Home Insurance', text: 'Protection for the structure and everything inside it against fire, theft and flood.' },
  { cat: 'general', icon: FiBriefcase, title: 'Shop & Business Cover', text: 'Stock, premises and liability cover for shops, offices and small businesses.' },
  { cat: 'plan', icon: FiTarget, title: 'Retirement Planning', text: 'How much you need, when you can stop working, and what to invest each month to get there.' },
  { cat: 'plan', icon: FiBookOpen, title: 'Child Education Planning', text: 'We work back from future college fees to a monthly amount you can start today.' },
  { cat: 'plan', icon: FiFileText, title: 'Tax Planning', text: 'Use 80C and 80D properly, with products that also make sense for the long term.' },
  { cat: 'plan', icon: FiRefreshCw, title: 'Portfolio Review', text: 'Bring every statement and policy you hold. We tell you what to keep, fix or stop.' },
  { cat: 'plan', icon: FiLifeBuoy, title: 'Claim Assistance', text: 'Forms, documents and follow-up with the insurer when you need the money.' },
];

export const partners = [
  { name: 'LIC of India', logo: '/partners/Lic.png' },
  { name: 'LIC Mutual Fund', logo: '/partners/LIC-Customer.jpg' },
  { name: 'HDFC', logo: '/partners/hdfc.jpg' },
  { name: 'The New India Assurance', logo: '/partners/NewIndia.png' },
  { name: 'Star Health Insurance', logo: '/partners/star.png' },
  { name: 'LenDen Club', logo: '/partners/lenden.png' },
];

export const faqs = [
  { q: 'How much do I need to start a mutual fund SIP?', a: 'Many funds accept SIPs from ₹500 a month. We help you pick an amount that fits your budget and goal, and you can raise it whenever your income grows.' },
  { q: 'Can I stop or pause an SIP?', a: 'Yes. There is no penalty for stopping an SIP, and most fund houses let you pause one. ELSS tax-saving funds are the exception for withdrawals: each instalment is locked in for three years.' },
  { q: 'Are mutual fund returns guaranteed?', a: 'No. Returns depend on the market and can fall as well as rise. That is why we match funds to how long you can stay invested and how much risk you are comfortable with.' },
  { q: 'I already have policies. Can you review them?', a: 'Yes. Bring your existing LIC, health and motor policies and any fund statements. We go through what each one covers, what it costs, and where the gaps are.' },
  { q: 'How do I book a consultation?', a: 'Use the booking form on the contact page, message us on WhatsApp, or call the office. The first meeting is free and you are under no obligation.' },
];

export const formatINR = (n) => {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
};

export const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The next six days the office is open. */
export function nextOpenDays() {
  const days = [];
  const d = new Date();
  while (days.length < 6) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push(new Date(d));
  }
  return days;
}
