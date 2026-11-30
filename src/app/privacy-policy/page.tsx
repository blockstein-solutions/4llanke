import Link from "next/link";
import { businessConfig } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How 4LLANKE collects and uses the contact details you share with us when you make an inquiry.",
  path: "/privacy-policy",
});

const name = businessConfig.name;

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="November 2026"
      intro={`How ${name} handles the information you share with us — in plain language.`}
      sections={[
        {
          id: "what-we-collect",
          title: "Information we collect",
          body: (
            <>
              <p>We only collect what you choose to share when you contact us, such as:</p>
              <ul>
                <li>Your name, email address and (optionally) phone number.</li>
                <li>The service you’re interested in and the message you write.</li>
                <li>If you’re sponsoring someone, the general location of the recipient.</li>
                <li>Messages you send us on WhatsApp or by email.</li>
              </ul>
              <p>We do not use advertising trackers on this website.</p>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use your information",
          body: (
            <ul>
              <li>To respond to your inquiry and explain services, requirements and next steps.</li>
              <li>To arrange and deliver the service you confirm, including sharing payment instructions.</li>
              <li>To keep basic records of the services we provide.</li>
            </ul>
          ),
        },
        {
          id: "never-send",
          title: "Information you should never send us",
          body: (
            <>
              <p>Please do not send us — through this website, WhatsApp, email or any other channel:</p>
              <ul>
                <li>Passwords for AI platforms, email, banking or any other account.</li>
                <li>Login, verification or two-factor authentication codes.</li>
                <li>M-Pesa or bank PINs, card numbers or other sensitive financial credentials.</li>
                <li>Identity documents, unless a specific, lawful need has been explained to you first.</li>
              </ul>
              <p>{name} will never ask for your platform credentials or authentication codes.</p>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Sharing your information",
          body: (
            <p>
              We do not sell your personal information. We only share it where needed to provide a service you’ve requested, where you’ve
              asked us to, or where required by law.
            </p>
          ),
        },
        {
          id: "third-parties",
          title: "Third-party platforms and services",
          body: (
            <p>
              AI training platforms (such as Outlier or Handshake AI), WhatsApp, email providers and payment providers have their own terms
              and privacy policies. When you use them, your information is handled under their policies, not ours. {name} is independent and
              not affiliated with these platforms unless explicitly stated.
            </p>
          ),
        },
        {
          id: "retention",
          title: "Retention and security",
          body: (
            <p>
              We keep inquiry information only as long as needed to respond, deliver services and keep reasonable records, and we take
              reasonable steps to protect it. No method of transmission over the internet is completely secure.
            </p>
          ),
        },
        {
          id: "your-rights",
          title: "Your choices and rights",
          body: (
            <p>
              You can ask us to access, correct or delete the personal information we hold about you, subject to applicable law, including
              Kenya’s Data Protection Act, 2019. Contact us through the <Link href="/contact" className="text-brand-600 underline">contact page</Link>.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: <p>We may update this policy from time to time. The latest version will always be on this page.</p>,
        },
      ]}
    />
  );
}
