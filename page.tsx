import Link from "next/link";
import { businessConfig } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms that apply when you use 4LLANKE’s AI training, guidance and support services.",
  path: "/terms",
});

const name = businessConfig.name;

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="November 2026"
      intro={`The simple terms that apply when you use ${name}’s services.`}
      sections={[
        {
          id: "services",
          title: "Our services",
          body: (
            <p>
              {name} provides educational and support-oriented services related to AI training and freelancing: training, guidance,
              application and onboarding assistance, workflow support, CV preparation, referrals where permitted, and consultations.
            </p>
          ),
        },
        {
          id: "no-guarantees",
          title: "No guarantees of approval, tasks or earnings",
          body: (
            <>
              <p>Third-party platforms control eligibility, approvals, task availability and payments. We do not guarantee:</p>
              <ul>
                <li>Platform acceptance, account approval or account activation.</li>
                <li>Task allocation, task availability or project placement.</li>
                <li>Earnings, employment or any particular outcome.</li>
              </ul>
            </>
          ),
        },
        {
          id: "eligibility",
          title: "Platform rules and eligibility",
          body: (
            <>
              <p>
                You must follow each platform’s terms of service, identity verification, account ownership and geographical eligibility rules.
                Accounts must be created and operated in your own legitimate identity, and only where you are eligible.
              </p>
              <p>We do not provide, and you may not request, any service involving:</p>
              <ul>
                <li>Circumventing location restrictions or using false residency information.</li>
                <li>Buying, selling, renting or sharing accounts or credentials.</li>
                <li>Impersonation, identity misuse or bypassing verification systems.</li>
                <li>Manipulating platforms or breaching their terms.</li>
              </ul>
              <p>We may decline or stop a service if we believe it would breach these rules.</p>
            </>
          ),
        },
        {
          id: "your-work",
          title: "Your responsibilities",
          body: (
            <p>
              Where you work on a platform, you remain responsible for completing your own assigned work, unless the platform expressly
              permits delegated assistance. Do not share passwords, login codes or PINs with us or anyone else.
            </p>
          ),
        },
        {
          id: "pricing",
          title: "Pricing and payment",
          body: (
            <>
              <p>
                Service prices are displayed on our <Link href="/services" className="text-brand-600 underline">Services page</Link> in Kenyan
                Shillings (KES) or US Dollars (USD). Payment instructions are shared after your service has been confirmed. We accept M-Pesa,
                M-Pesa Till, bank transfer and cryptocurrency.
              </p>
              <p>Any referral incentives we receive in connection with an opportunity will be disclosed to you before you proceed.</p>
            </>
          ),
        },
        {
          id: "sponsorship",
          title: "Sponsored services",
          body: (
            <p>
              A sponsor may pay for a service on behalf of another person. The service is delivered to the recipient, who must meet any
              applicable eligibility requirements. Sponsorship does not guarantee employment, platform acceptance, tasks or income.
            </p>
          ),
        },
        {
          id: "refunds",
          title: "Changes, cancellations and refunds",
          body: (
            <p>
              Please discuss scheduling changes or cancellations with us as early as possible. Any refund or rescheduling will be agreed with
              you at the time, based on how much of the service has been delivered.
            </p>
          ),
        },
        {
          id: "third-party",
          title: "Third-party platforms",
          body: (
            <p>
              {name} is independent and not affiliated with or endorsed by Outlier, Handshake AI or other platforms unless explicitly stated.
              Their names are used only to describe the platforms our guidance relates to. Their own terms and privacy policies apply.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Limitation of liability",
          body: (
            <p>
              Our services are provided for educational and support purposes. To the extent permitted by law, {name} is not liable for
              decisions made by third-party platforms or for indirect losses arising from the use of our services.
            </p>
          ),
        },
        {
          id: "law",
          title: "Governing law and changes",
          body: <p>These terms are governed by the laws of Kenya. We may update them from time to time; the latest version is always on this page.</p>,
        },
      ]}
    />
  );
}
