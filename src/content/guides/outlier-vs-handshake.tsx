import type { Guide } from "./types";
import { GuideLink, ServiceLink, Table } from "./parts";

export const outlierVsHandshake: Guide = {
  slug: "outlier-vs-handshake-ai",
  topic: "Comparison",
  title: "Outlier vs Handshake AI: a full comparison",
  metaTitle: "Outlier vs Handshake AI: Full Comparison",
  metaDescription:
    "Compare Outlier and Handshake AI on countries, requirements, onboarding, assessments, retakes and pay. Includes what the rules mean for Kenya.",
  summary: "How the two platforms differ on who can join, how they test you and how they pay, so you can choose the one that fits.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["platform-onboarding", "ai-tasking-guidance", "one-on-one-consultation"],
  related: ["remote-ai-training-jobs-by-country", "how-to-join-outlier-ai-kenya", "handshake-ai-onboarding-requirements"],
  quickAnswer: (
    <>
      <p>
        <strong>Your location usually decides this for you.</strong> Outlier accepts people in a long list of countries. Handshake AI is mainly
        for people with US work authorization. If you are in the US and qualify for both, you can apply to both and see which one has projects
        in your field.
      </p>
      <p>
        <strong>Neither is open to a new applicant living in Kenya today</strong>, unless Handshake AI has sent you an invitation. Both positions
        were checked on 26 December 2026.
      </p>
    </>
  ),
  sections: [
    {
      id: "side-by-side",
      title: "Outlier and Handshake AI side by side",
      body: (
        <>
          <p>Everything here comes from the two companies’ own pages, listed at the end.</p>
          <Table
            caption="Outlier compared with Handshake AI"
            head={["", "Outlier", "Handshake AI"]}
            rows={[
              ["Who runs it", "Scale AI", "Handshake, the US student and graduate careers network"],
              ["Where you can work", "Only from countries on its published list", "The US and its territories. Work abroad needs written approval"],
              ["Kenya", "Not on the list", "By invitation only"],
              ["Work authorization", "A visa, if you are on one, must permit work", "Supported US status, with an SSN or ITIN"],
              ["Education", "Depends on the project. Some need no degree", "Matched on your field and expertise"],
              ["Documents", "CV, LinkedIn, local ID and local phone number", "PDF CV, ID, phone number, tax form, and work authorization documents where needed"],
              ["Identity check", "Government ID and selfie through Persona", "Government ID and selfie through Persona"],
              ["Testing", "Skill screenings at sign-up, then assessments per project", "Assessments per project: quiz, sample task, skills test or video"],
              ["Retakes", "Not stated in its FAQ", "Usually not allowed"],
              ["Pay schedule", "Weekly, on Tuesdays", "Weekly, normally sent by Wednesday"],
              ["Payout route", "PayPal, Airtm or ACH bank transfer", "The payout account set up in your dashboard"],
              ["VPN use", "Not allowed to hide a restricted country", "Not allowed at all"],
            ]}
          />
        </>
      ),
    },
    {
      id: "eligibility",
      title: "Eligibility: the biggest difference",
      body: (
        <>
          <p>
            Outlier works country by country. If yours is on its list, you can apply whether or not you have ties to the US. In Africa, that means
            Algeria, Cameroon, Egypt, Madagascar, Malawi, Morocco, South Africa and Tanzania. Individual projects can still be limited to certain
            regions or languages.
          </p>
          <p>
            Handshake AI works by legal status. It supports US citizens, permanent residents and several visa and protection categories, and
            excludes others such as H-1B and the STEM OPT extension. Living in a particular country outside the US does not make you eligible.
          </p>
          <p>
            So a graduate in Dar es Salaam can apply to Outlier but not openly to Handshake AI. A Kenyan student in Texas on approved OPT may be
            able to apply to both.
          </p>
        </>
      ),
    },
    {
      id: "onboarding",
      title: "Onboarding: how each one starts",
      body: (
        <>
          <p>
            <strong>Outlier</strong> puts general onboarding first. You build a profile, choose up to ten skills, take screenings and verify your
            ID. Outlier says this usually takes 30 to 90 minutes, and ID processing can add a day or two. After that, each project has its own
            onboarding.
          </p>
          <p>
            <strong>Handshake AI</strong> asks more legal and financial questions. You confirm your work authorization, accept a contractor
            agreement, complete a tax form and set up a payout account. After applying, you wait to be matched with a project.
          </p>
          <p>
            Read each in detail in our guides to <GuideLink slug="how-to-join-outlier-ai-kenya">joining Outlier</GuideLink> and{" "}
            <GuideLink slug="handshake-ai-onboarding-requirements">Handshake AI requirements</GuideLink>.
          </p>
        </>
      ),
    },
    {
      id: "assessments",
      title: "Assessments: how you are tested",
      body: (
        <>
          <p>
            On both platforms, passing sign-up is only the beginning. Paid work comes after you qualify for a specific project, and you may have
            to do that again for the next one.
          </p>
          <p>
            Handshake AI is clearer about what happens when you fail. Most assessments cannot be retaken, though you stay eligible for other
            projects. Outlier’s FAQ does not promise a second attempt either, so prepare as if you will get one chance.
          </p>
          <p>
            The skills tested overlap. You need to follow detailed guidelines, compare AI answers fairly, check facts and explain your reasoning
            in clear writing. Our <GuideLink slug="how-to-pass-ai-training-assessments">assessment guide</GuideLink> covers all four.
          </p>
        </>
      ),
    },
    {
      id: "pay",
      title: "Pay and reliability of work",
      body: (
        <>
          <p>
            Both pay weekly and treat you as an independent contractor, which means you handle your own tax. Rates vary by project, skill and
            location. We do not quote an average, because a number from someone in another country or field tells you little about what you will be
            offered. Look at the rate shown on the project before you accept it.
          </p>
          <p>
            Neither platform promises steady hours. Projects pause, finish and fill up. Treat this as variable income, keep your other options
            open and do not leave a job on the strength of one good week.
          </p>
        </>
      ),
    },
    {
      id: "choose",
      title: "Which one should you choose?",
      body: (
        <ul>
          <li>
            <strong>You live in a country Outlier lists, outside the US:</strong> Outlier is the realistic option of the two.
          </li>
          <li>
            <strong>You live in the US with supported status:</strong> consider both. Handshake AI may suit you if you already use Handshake
            through your university.
          </li>
          <li>
            <strong>You are in the US on an unsupported visa:</strong> speak to an immigration adviser before applying anywhere.
          </li>
          <li>
            <strong>You live in Kenya:</strong> choose neither for now. See the{" "}
            <GuideLink slug="best-ai-training-platforms-kenya">platforms that accept Kenya</GuideLink>.
          </li>
          <li>
            <strong>You have a Handshake AI invitation in Kenya:</strong> confirm that it is genuine, then follow the instructions in it.
          </li>
        </ul>
      ),
    },
    {
      id: "help",
      title: "Get help with your choice",
      body: (
        <p>
          If you are eligible for one of them, <ServiceLink slug="platform-onboarding" /> prepares you for registration and assessments. If you
          are already in and struggling with instructions, look at <ServiceLink slug="ai-tasking-guidance" />. If you are unsure where you stand,
          a <ServiceLink slug="one-on-one-consultation" /> can settle that before you spend more.
        </p>
      ),
    },
  ],
  sources: [
    { label: "Outlier: Flexible Working Guidelines", href: "https://outlier.ai/legal/flexible-working-guidelines" },
    { label: "Outlier: Frequently asked questions", href: "https://outlier.ai/faq" },
    { label: "Handshake: Fellowship work authorization eligibility", href: "https://support.joinhandshake.com/hc/en-us/articles/32245223383703-Fellowship-Work-Authorization-Eligibility" },
    { label: "Handshake AI: Assessments", href: "https://ai-support.joinhandshake.com/articles/41129932721431" },
    { label: "Handshake AI: Working from outside the United States", href: "https://ai-support.joinhandshake.com/articles/37145099086743" },
    { label: "Handshake AI: Payments processing", href: "https://support.joinhandshake.com/hc/en-us/articles/32263614087575-Handshake-AI-Payments-Processing" },
  ],
};
