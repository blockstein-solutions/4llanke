import type { Guide } from "./types";
import { GuideLink, ServiceLink } from "./parts";

export const cvChecklist: Guide = {
  slug: "ai-training-cv-checklist",
  topic: "CV checklist",
  title: "AI training CV checklist: what to include and what to cut",
  metaTitle: "AI Training CV Checklist (With Examples)",
  metaDescription:
    "A practical CV checklist for AI training and remote work applications from Kenya, with before-and-after examples and a final check before you upload.",
  summary: "A section-by-section checklist with examples, for people applying to AI training platforms and remote roles.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["cv-preparation", "one-on-one-consultation"],
  related: ["how-to-pass-ai-training-assessments", "best-ai-training-platforms-kenya", "how-to-join-outlier-ai-kenya"],
  quickAnswer: (
    <>
      <p>
        <strong>Keep it to one or two pages, lead with the subject you know best, and prove each skill with something you have done.</strong> Save
        it as a PDF, make it match your LinkedIn profile, and leave out your photo, ID number and other private details.
      </p>
      <p>
        Platforms use your CV to decide which projects and tests to offer you. A vague CV gets you vague matches, or none. Work through the
        four checklists in order, then run the final check before you upload anything.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-different",
      title: "Why this CV is different from a local job CV",
      body: (
        <>
          <p>
            A CV for an office job in Nairobi often opens with personal details and a list of duties. An AI training platform is asking a narrower
            question: what do you know well enough to judge whether an AI answer is right?
          </p>
          <p>
            Your field, your writing and your attention to detail therefore matter more than your marital status or your high school prefect role.
            Outlier, for example, says it checks CVs against minimum requirements for each subject area. Make yours easy to match.
          </p>
        </>
      ),
    },
    {
      id: "top",
      title: "Checklist 1: the top of the page",
      body: (
        <ul>
          <li>Your full name, exactly as it appears on your ID</li>
          <li>City and country, for example “Nairobi, Kenya”. Never list a country you do not live in</li>
          <li>A professional email address and a phone number with the country code</li>
          <li>A LinkedIn link that opens correctly</li>
          <li>A headline that names your field, such as “Biology graduate and science writer”</li>
          <li>A two or three line summary of your subject, experience and languages</li>
        </ul>
      ),
    },
    {
      id: "skills",
      title: "Checklist 2: skills that match the work",
      body: (
        <>
          <ul>
            <li>List your strongest subjects first, and only those you would be happy to be tested on today</li>
            <li>Name languages with an honest level: English (fluent), Kiswahili (native), Dholuo (native)</li>
            <li>Include writing, editing, research and fact-checking if you have done them</li>
            <li>Name specific tools: Excel, Python, Figma, SPSS</li>
            <li>Mention AI tools you use, and what you use them for</li>
          </ul>
          <p>
            Kenyan languages are worth space. Projects that need speakers of a particular language can only find you if you have listed it.
          </p>
        </>
      ),
    },
    {
      id: "experience",
      title: "Checklist 3: experience with proof",
      body: (
        <>
          <p>Start each point with what you did, then add scale, a result or a standard you worked to. Compare these:</p>
          <ul>
            <li>
              <strong>Before:</strong> “Responsible for marking.” <strong>After:</strong> “Marked 120 Form Three chemistry scripts each term
              against a set marking scheme and wrote feedback for every student.”
            </li>
            <li>
              <strong>Before:</strong> “Did data entry.” <strong>After:</strong> “Entered and checked 300 customer records a week, correcting
              duplicates before the monthly report.”
            </li>
            <li>
              <strong>Before:</strong> “Good at writing.” <strong>After:</strong> “Wrote 40 health articles for a local blog, each checked against
              published sources.”
            </li>
          </ul>
          <p>
            Those examples show judgement, accuracy and consistency, which is what AI training work needs. Use your own true numbers. Do not copy
            ours.
          </p>
          <p>
            No formal job yet? Use teaching practice, university projects, volunteering, church or community records, or freelance work. If you
            have worked on tasking platforms before, name the type of work, and respect any confidentiality rules about clients and projects.
          </p>
        </>
      ),
    },
    {
      id: "education",
      title: "Checklist 4: education and certificates",
      body: (
        <ul>
          <li>Degree or diploma, institution, field and graduation year</li>
          <li>A thesis or final project title if it relates to the work you want</li>
          <li>Professional registration, such as CPA, nursing or teaching, where you hold it</li>
          <li>Short courses only if they support a skill you are claiming</li>
          <li>Current students: your course and expected graduation date</li>
          <li>Teaching or tutoring in your subject, since explaining an answer clearly is close to what reviewers do</li>
        </ul>
      ),
    },
    {
      id: "remove",
      title: "What to leave out",
      body: (
        <ul>
          <li>National ID number, KRA PIN, date of birth, religion and marital status</li>
          <li>Photos, heavy colours, skill bars and text boxes that software may not read</li>
          <li>Referees’ phone numbers, unless you are asked for them</li>
          <li>“Hardworking team player” and other claims with nothing behind them</li>
          <li>Skills copied from a job advert that you do not have. Screening tests expose them quickly</li>
        </ul>
      ),
    },
    {
      id: "final-check",
      title: "Final check before you upload",
      body: (
        <ol>
          <li>Is it one or two pages, in a clean font, with clear headings?</li>
          <li>Do the job titles and dates match LinkedIn?</li>
          <li>Can a stranger tell your main subject within ten seconds?</li>
          <li>Does every important skill have proof somewhere on the page?</li>
          <li>Have you read it aloud and fixed the spelling?</li>
          <li>Is it a PDF with a sensible file name, such as “Jane-Wanjiku-CV.pdf”?</li>
          <li>When you copy the text out of the PDF, does it paste in the right order? If not, software may struggle with it too.</li>
        </ol>
      ),
    },
    {
      id: "help",
      title: "Want us to prepare it for you?",
      body: (
        <>
          <p>
            <ServiceLink slug="cv-preparation" /> gives you a professional CV suited to AI training and remote work, built from your real
            experience. To start, send us your current CV or a simple list of your education, work and skills, along with the kind of role you
            want. We do not invent experience, because you will be asked about it.
          </p>
          <p>
            If you are unsure which direction to take, a <ServiceLink slug="one-on-one-consultation" /> can settle that first. When your CV is
            ready, check the <GuideLink slug="best-ai-training-platforms-kenya">platforms that accept Kenya</GuideLink> and prepare for the{" "}
            <GuideLink slug="how-to-pass-ai-training-assessments">assessment</GuideLink>.
          </p>
        </>
      ),
    },
  ],
  sources: [
    { label: "Outlier: Frequently asked questions (CV and LinkedIn requirements)", href: "https://outlier.ai/faq" },
    { label: "Outlier: What to expect from onboarding (choosing skills)", href: "https://outlier.ai/blog/your-first-steps-on-outlier-what-to-expect-from-onboarding" },
    { label: "Handshake AI: Apply to the Fellowship (PDF CV requirement)", href: "https://ai-support.joinhandshake.com/articles/32244754462615" },
  ],
};
