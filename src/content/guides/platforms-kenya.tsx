import type { Guide } from "./types";
import { Ext, GuideLink, ServiceLink, Table } from "./parts";

export const platformsKenya: Guide = {
  slug: "best-ai-training-platforms-kenya",
  topic: "Platforms",
  title: "Best AI training platforms in Kenya: who accepts you and who does not",
  metaTitle: "Best AI Training Platforms in Kenya (2026)",
  metaDescription:
    "Which AI training platforms accept people in Kenya? micro1, CrowdGen, DataAnnotation, Outlier, Mercor and more, checked against official country rules.",
  summary: "Eight platforms compared on the question that matters first: do their own rules let someone living in Kenya work there?",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["platform-onboarding", "ai-training", "cv-preparation"],
  related: ["remote-ai-training-jobs-by-country", "ai-training-cv-checklist", "mpesa-remote-work-kenya"],
  quickAnswer: (
    <>
      <p>
        <strong>micro1 is the strongest starting point we found for people in Kenya.</strong> It names the countries it cannot hire from, and
        Kenya is not one of them. CrowdGen by Appen, DataAnnotation and Uber AI Solutions are worth checking next, but confirm that Kenya is accepted when you sign up.
      </p>
      <p>
        Outlier, Mercor and new Mindrift registrations are not open to Kenya. Handshake AI is by invitation only. We checked all of these on 26
        December 2026.
      </p>
    </>
  ),
  sections: [
    {
      id: "comparison",
      title: "Platform eligibility for Kenya at a glance",
      body: (
        <Table
          caption="AI training platforms and their position on Kenya, checked 26 December 2026"
          head={["Platform", "Kenya", "What the official page says", "How it pays"]}
          rows={[
            ["micro1", "Not excluded", "Kenya is not on its list of countries it cannot hire from", "USD, twice a month, through Deel"],
            ["CrowdGen (Appen)", "Check at sign-up", "Payout pages say options depend on your country", "PayPal, Payoneer, Airtm, SWIFT or local bank"],
            ["DataAnnotation", "Check at sign-up", "FAQ gives no country list", "PayPal"],
            ["Uber AI Solutions", "Check at sign-up", "Free sign-up with ID. No public country list found", "Linked bank account"],
            ["Outlier", "Not accepted", "Kenya is not on its permitted list", "PayPal, Airtm or ACH"],
            ["Mercor", "Not accepted", "Kenya is not on its supported list", "Stripe or Wise"],
            ["Mindrift (Toloka)", "New sign-ups closed", "New registrations from Kenya are not supported. Existing accounts are not affected", "See your account"],
            ["Handshake AI", "Invitation only", "Open route needs US work authorization", "Payout account in your dashboard"],
          ]}
        />
      ),
    },
    {
      id: "micro1",
      title: "micro1",
      body: (
        <>
          <p>
            micro1 matches people who have knowledge in a field with AI training projects. Engineering, finance, healthcare and law are among the
            areas it recruits for. Its <Ext href="https://www.micro1.ai/experts">experts page</Ext> says it hires around the world apart from
            about twenty named countries.
          </p>
          <p>
            Expect an interview with an AI recruiter called Zara. Passing it certifies your skill and makes you eligible to be matched, but
            micro1 says certification does not guarantee a placement. Each role can also have its own location rules, so read the listing before
            you spend time on the interview.
          </p>
        </>
      ),
    },
    {
      id: "crowdgen",
      title: "CrowdGen by Appen",
      body: (
        <p>
          CrowdGen replaced Appen Connect. It offers data collection, annotation and language work, which can be more approachable if you do not
          have specialist qualifications. Projects are matched by country and language, so a full profile, including the Kenyan languages you
          speak, gives you more chances. Check the withdrawal methods in your dashboard before you do any work.
        </p>
      ),
    },
    {
      id: "confirm-first",
      title: "DataAnnotation and Uber AI Solutions",
      body: (
        <>
          <p>
            <strong>DataAnnotation</strong> asks for fluent English and reliable internet. It gives you one attempt at the Starter Assessment and
            allows no retakes, so prepare first. It charges no fees. Because its FAQ does not say which countries it accepts, look for Kenya in
            the sign-up form before you invest an evening in the test.
          </p>
          <p>
            <strong>Uber AI Solutions</strong> is separate from driving. It offers tasks such as rating AI answers, translation and labelling.
            Independent reviewers report that Kenya is accepted, but we could not confirm that on a public Uber page. Sign-up is free, so you can
            check safely.
          </p>
        </>
      ),
    },
    {
      id: "not-open",
      title: "Platforms that do not accept new people from Kenya",
      body: (
        <>
          <p>
            <strong>Outlier</strong> lists eight African countries and Kenya is not among them. The details are in our guide to{" "}
            <GuideLink slug="how-to-join-outlier-ai-kenya">joining Outlier from Kenya</GuideLink>. <strong>Mercor</strong> says it cannot onboard
            people in unsupported countries and tells them not to begin work. <strong>Mindrift</strong> stopped new registrations from Kenya on a
            page updated in November 2026.
          </p>
          <p>
            You will still see job posts from these companies on social media. A visible listing does not mean you can be hired. Do not use a VPN
            or somebody else’s account to get in, because you can lose the account and your unpaid earnings.
          </p>
        </>
      ),
    },
    {
      id: "choose",
      title: "How to choose the right platform",
      body: (
        <ol>
          <li>
            <strong>Check the country rule first.</strong> Use the platform’s own help or legal page, not a video.
          </li>
          <li>
            <strong>Match it to your background.</strong> Specialist platforms reward degrees and work experience. Crowd platforms are more open
            to beginners and language skills.
          </li>
          <li>
            <strong>Confirm how you will be paid.</strong> Make sure you can receive money by that method in Kenya. Our{" "}
            <GuideLink slug="mpesa-remote-work-kenya">M-Pesa guide</GuideLink> explains the routes.
          </li>
          <li>
            <strong>Prepare before you apply.</strong> Fix your <GuideLink slug="ai-training-cv-checklist">CV</GuideLink> and practise for{" "}
            <GuideLink slug="how-to-pass-ai-training-assessments">assessments</GuideLink>, since many cannot be retaken.
          </li>
          <li>
            <strong>Apply to two or three.</strong> Work comes and goes on every platform, so do not depend on one.
          </li>
        </ol>
      ),
    },
    {
      id: "scams",
      title: "How to avoid scams",
      body: (
        <>
          <p>
            Real AI training platforms do not charge you to apply. Walk away from anyone who asks for a “registration fee” for the platform
            itself, sells ready-made accounts, asks for your passwords or codes, or promises a fixed daily income.
          </p>
          <p>
            Paying for training or a CV is a different thing, as long as the seller is clear about what you get. No honest provider can promise
            approval, tasks or earnings. That includes us.
          </p>
        </>
      ),
    },
    {
      id: "help",
      title: "Where 4LLANKE fits in",
      body: (
        <p>
          If you are new, <ServiceLink slug="ai-training" /> explains how this work operates before you apply anywhere. If you have chosen a
          platform that accepts Kenya, <ServiceLink slug="platform-onboarding" /> guides you through registration, profile and assessments. If
          your CV is holding you back, start with <ServiceLink slug="cv-preparation" />. All three can be paid by M-Pesa once we have confirmed
          the service with you.
        </p>
      ),
    },
  ],
  sources: [
    { label: "micro1: Experts page (countries it cannot hire from)", href: "https://www.micro1.ai/experts" },
    { label: "micro1: Contributor FAQs (pay and Deel)", href: "https://library.micro1.ai/working/faqs" },
    { label: "CrowdGen: Payments", href: "https://crowdgen.com/payments" },
    { label: "DataAnnotation: FAQs", href: "https://dataannotation.tech/faqs" },
    { label: "Uber AI Solutions: Earn", href: "https://www.uber.com/gb/en/earn/ai-solutions" },
    { label: "Outlier: Flexible Working Guidelines", href: "https://outlier.ai/legal/flexible-working-guidelines" },
    { label: "Mercor: Supported countries and regions", href: "https://www.mercor.com/supported-countries/" },
    { label: "Mindrift: Eligibility and geographic restrictions", href: "https://mindrift.ai/legal/eligibility-and-geographic-restrictions" },
    { label: "Handshake: Work authorization eligibility", href: "https://support.joinhandshake.com/hc/en-us/articles/32245223383703-Fellowship-Work-Authorization-Eligibility" },
  ],
};
