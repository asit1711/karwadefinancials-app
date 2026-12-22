import { LegalPage } from "@/components/legal/LegalPage";
import { disclaimer } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "What the information on this website can and cannot tell you about insurance, mutual funds and loans.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return <LegalPage document={disclaimer} />;
}
