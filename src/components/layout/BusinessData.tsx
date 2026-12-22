import { facts } from "@/data/facts";
import { siteUrl } from "@/lib/site";

/** Business details for search engines. Left out until the client confirms every one of them. */
export function BusinessData() {
  const { businessName, phone, email, address } = facts;
  if ([businessName, phone, email, address].some((fact) => fact.status !== "confirmed")) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessName.text,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.svg`,
    telephone: phone.text,
    email: email.text,
    address: { "@type": "PostalAddress", streetAddress: address.text, addressLocality: "Nagpur", addressCountry: "IN" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
