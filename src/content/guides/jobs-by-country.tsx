import type { Guide } from "./types";
import { GuideLink, ServiceLink, Table } from "./parts";

export const jobsByCountry: Guide = {
  slug: "remote-ai-training-jobs-by-country",
  topic: "Remote work",
  title: "Remote AI training jobs by country: where you can work",
  metaTitle: "Remote AI Training Jobs by Country (2026)",
  metaDescription:
    "Can you do remote AI training work from your country? See which platforms accept 26 countries in Africa, Asia, Europe, the Gulf and the Americas.",
  summary: "A country-by-country look at remote AI training work, with a beginner’s plan that works wherever you live.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["ai-training", "platform-onboarding", "one-on-one-consultation"],
  related: ["best-ai-training-platforms-kenya", "outlier-vs-handshake-ai", "how-to-pass-ai-training-assessments"],
  quickAnswer: (
    <>
      <p>
        <strong>Where you live decides which platforms you can join.</strong> People in the US, Canada, the UK, India, the Philippines, the UAE,
        South Africa and Tanzania have the widest choice. Kenya, Ethiopia, Uganda and Pakistan have fewer options among the best-known platforms.
      </p>
      <p>
        We checked 26 countries against the platforms’ own pages on 26 December 2026. Being accepted as a country does not guarantee you a
        project.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-it-is",
      title: "What remote AI training work involves",
      body: (
        <>
          <p>
            AI companies need people to check and improve what their systems produce. You might compare two answers and explain which is better,
            write examples, check facts, record speech or review code. You work online from home, usually as an independent contractor.
          </p>
          <p>
            Most platforms have flexible hours. In return, the work is not steady. Projects open, pause and end, so it suits people who want extra
            income more than those who need a fixed salary.
          </p>
        </>
      ),
    },
    {
      id: "countries",
      title: "Which countries each platform accepts",
      body: (
        <>
          <p>
            “Yes” means the country is on the platform’s published list. For micro1, it means the country is not among those it says it cannot hire
            from. Individual projects can still be limited to certain places.
          </p>
          <Table
            compact
            caption="Countries accepted by Outlier, Mercor and micro1, checked 26 December 2026"
            head={["Where you live", "Outlier", "Mercor", "micro1"]}
            rows={[
              ["US, Canada, Mexico, Brazil", "Yes", "Yes", "Yes"],
              ["UK, Ireland, Germany, France", "Yes", "Yes", "Yes"],
              ["UAE, Saudi Arabia, Qatar", "Yes", "Yes", "Yes"],
              ["India, Bangladesh, Philippines, Indonesia", "Yes", "Yes", "Yes"],
              ["Australia, New Zealand", "Yes", "Yes", "Yes"],
              ["South Africa, Tanzania", "Yes", "Yes", "Yes"],
              ["Nigeria, Ghana, Rwanda", "No", "Yes", "Yes"],
              ["Kenya, Uganda, Pakistan", "No", "No", "Yes"],
              ["Ethiopia", "No", "No", "No"],
            ]}
          />
          <p>
            <strong>Handshake AI</strong> is different. Its open route is for people with supported US work authorization, and everyone else needs an
            invitation. <strong>Mindrift</strong> does not take new registrations from Kenya, Nigeria, Ethiopia or Pakistan.
          </p>
        </>
      ),
    },
    {
      id: "read-by-region",
      title: "What this means where you live",
      body: (
        <>
          <h3>Kenya and East Africa</h3>
          <p>
            Tanzania has the widest choice in the region, while Rwanda can use Mercor and micro1. For Kenya, start with our guide to the{" "}
            <GuideLink slug="best-ai-training-platforms-kenya">best AI training platforms in Kenya</GuideLink>, which also covers smaller options
            and how to get paid.
          </p>
          <h3>Africans living abroad</h3>
          <p>
            Platforms look at where you live and work, not only your nationality. A Kenyan living in Dubai, London or Toronto can apply as a
            resident of that country, with an ID and phone number that match. Your visa must also allow you to work, so check its conditions first.
          </p>
          <h3>North America and Europe</h3>
          <p>
            Country rules are rarely the problem here. Competition is, so show a clear subject you know well. In the US, compare{" "}
            <GuideLink slug="outlier-vs-handshake-ai">Outlier and Handshake AI</GuideLink> before you choose.
          </p>
          <h3>Asia and the Gulf</h3>
          <p>
            Most of the countries we checked are accepted. Look out for projects in your own language as well as English, because fewer people can
            do them.
          </p>
        </>
      ),
    },
    {
      id: "other-remote-work",
      title: "Other remote work to consider",
      body: (
        <>
          <p>
            If the well-known platforms do not accept your country, AI training is not your only way to work online. These are open to more people,
            because the client chooses you directly:
          </p>
          <ul>
            <li>
              <strong>Freelance services</strong> such as writing, design, bookkeeping, translation and virtual assistance.
            </li>
            <li>
              <strong>Remote jobs</strong> in customer support, sales, teaching or technology, with a contract and regular pay.
            </li>
            <li>
              <strong>Building websites and simple apps.</strong> AI tools make this easier to learn. See{" "}
              <GuideLink slug="what-is-vibecoding-training">what vibecoding training covers</GuideLink>.
            </li>
          </ul>
          <p>
            If you live in Kenya, our guide to <GuideLink slug="mpesa-remote-work-kenya">remote work and M-Pesa</GuideLink> explains these options
            and how the money reaches you.
          </p>
        </>
      ),
    },
    {
      id: "start",
      title: "How to start remote work with no experience",
      body: (
        <ol>
          <li>
            <strong>Choose one strength.</strong> It could be a language, a school subject, your job or good writing.
          </li>
          <li>
            <strong>Confirm your country.</strong> Open the platform’s official page, since the lists change.
          </li>
          <li>
            <strong>Fix your CV.</strong> Use our <GuideLink slug="ai-training-cv-checklist">CV checklist</GuideLink> to show proof of what you can
            do.
          </li>
          <li>
            <strong>Prepare for the test.</strong> Read <GuideLink slug="how-to-pass-ai-training-assessments">how to pass assessments</GuideLink>{" "}
            before you begin, because you may get only one attempt.
          </li>
          <li>
            <strong>Sort out payment.</strong> Check that you can receive money by the platform’s method in your country.
          </li>
          <li>
            <strong>Apply to more than one.</strong> Keep a second source of work for quiet weeks.
          </li>
        </ol>
      ),
    },
    {
      id: "rules",
      title: "Rules that apply everywhere",
      body: (
        <ul>
          <li>Use your own name, documents and account.</li>
          <li>Do not use a VPN to appear to be in another country. Platforms check, and you can lose unpaid earnings.</li>
          <li>Never pay a platform to join. Real ones do not charge an application fee.</li>
          <li>Keep client material confidential.</li>
          <li>Record what you earn, and check the tax rules where you live.</li>
        </ul>
      ),
    },
    {
      id: "help",
      title: "Get help from anywhere",
      body: (
        <>
          <p>
            4LLANKE is based in Nairobi and works with clients online, in Kenya and abroad. <ServiceLink slug="ai-training" /> explains how the work
            operates. <ServiceLink slug="platform-onboarding" /> helps you prepare for a platform that accepts your country. If you are not sure
            where to begin, book a <ServiceLink slug="one-on-one-consultation" />.
          </p>
          <p>
            You can pay by M-Pesa in Kenya, or by bank transfer or cryptocurrency from abroad. Tell us where you live in your first message, and we
            will say whether we can help before you pay.
          </p>
        </>
      ),
    },
  ],
  sources: [
    { label: "Outlier: Flexible Working Guidelines", href: "https://outlier.ai/legal/flexible-working-guidelines" },
    { label: "Mercor: Supported countries and regions", href: "https://www.mercor.com/supported-countries/" },
    { label: "micro1: Experts page (countries it cannot hire from)", href: "https://www.micro1.ai/experts" },
    { label: "Mindrift: Eligibility and geographic restrictions", href: "https://mindrift.ai/legal/eligibility-and-geographic-restrictions" },
    { label: "Handshake: Work authorization eligibility", href: "https://support.joinhandshake.com/hc/en-us/articles/32245223383703-Fellowship-Work-Authorization-Eligibility" },
  ],
};
