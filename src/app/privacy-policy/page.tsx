import { LegalPage } from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How we use the details you send through this website, who sees them, how long we keep them and the choices you have.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPage document={privacyPolicy} />;
}
