import type { Guide } from "./types";
import { Ext, GuideLink, ServiceLink } from "./parts";

export const handshakeRequirements: Guide = {
  slug: "handshake-ai-onboarding-requirements",
  topic: "Handshake AI",
  title: "Handshake AI onboarding requirements: who can join and what you need",
  metaTitle: "Handshake AI Onboarding Requirements (2026)",
  metaDescription:
    "Handshake AI’s work authorization rules, documents, sign-up steps, assessments and pay, checked against its help centre. Includes the position for Kenya.",
  summary: "The eligibility rules, documents and steps, with a straight answer for applicants in Kenya and elsewhere outside the US.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["platform-onboarding", "account-setup-assistance", "ai-tasking-guidance"],
  related: ["outlier-vs-handshake-ai", "how-to-pass-ai-training-assessments", "best-ai-training-platforms-kenya"],
  quickAnswer: (
    <>
      <p>
        <strong>Handshake AI is mainly open to people with valid US work authorization.</strong> You need an SSN or ITIN, a PDF CV, a phone
        number, a government ID, tax details and a payout account. You also have to pass an assessment for each project.
      </p>
      <p>
        <strong>From Kenya, you can take part only if Handshake AI invites you.</strong> Its help centre says participation by international
        fellows is currently invite-only. That was the position on 26 December 2026.
      </p>
    </>
  ),
  sections: [
    {
      id: "eligibility",
      title: "Who is eligible",
      body: (
        <>
          <p>
            Handshake’s <Ext href="https://support.joinhandshake.com/hc/en-us/articles/32245223383703-Fellowship-Work-Authorization-Eligibility">work authorization page</Ext>{" "}
            sets out who can join. The groups it supports include:
          </p>
          <ul>
            <li>US citizens and lawful permanent residents</li>
            <li>F-1 students on CPT or OPT, with approval from their school’s international student office</li>
            <li>L-2 spouses, and H-4 spouses who hold an employment authorization document</li>
            <li>People with DACA, refugee, asylum or Temporary Protected Status</li>
          </ul>
          <p>
            It lists the F-1 STEM OPT extension, J-1, H-1B, TN, and H-4 without an employment authorization document as not supported. If you are
            on a visa, check with your school or an immigration adviser before you sign anything. This guide is not legal advice.
          </p>
        </>
      ),
    },
    {
      id: "outside-us",
      title: "Can you join from Kenya or another country?",
      body: (
        <>
          <p>
            There is no open application route for people living in Kenya. Work is expected to be done from the US or its territories, and people
            already in the programme need written approval before they work while travelling. VPNs, proxies and remote desktop tools are not
            permitted.
          </p>
          <p>
            Some people outside the US do receive invitations. If one reaches you, treat it carefully. Check that it comes from Handshake’s own
            domain, sign in by typing the address yourself, and never pay to accept it. Handshake publishes advice on spotting fake messages in
            its help centre.
          </p>
          <p>
            Kenyan students and residents in the US are in a different position. If your status is on the supported list, you apply like anyone
            else there.
          </p>
        </>
      ),
    },
    {
      id: "documents",
      title: "What to prepare before you start",
      body: (
        <>
          <ul>
            <li>
              <strong>A CV in PDF format</strong>, up to 50 MB. Show your degree, field and practical experience clearly.
            </li>
            <li>
              <strong>A phone number</strong> that can receive a one-time code by text.
            </li>
            <li>
              <strong>A government-issued ID</strong> and a phone or laptop camera for the selfie check.
            </li>
            <li>
              <strong>Proof of work authorization</strong>, where your status requires it.
            </li>
            <li>
              <strong>Tax details.</strong> US persons complete a W-9, usually with their Social Security Number.
            </li>
            <li>
              <strong>A payout account</strong> in your own legal name.
            </li>
          </ul>
          <p>
            Your name should match across your ID, tax form and payout account. Fixing a mismatch later is slower than getting it right the first
            time.
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "The application and onboarding steps",
      body: (
        <>
          <ol>
            <li>Go to the Handshake AI sign-up page, or choose “AI Work” if you already use Handshake.</li>
            <li>Log in or create an account, then connect your school or skip that step to join the open network.</li>
            <li>Verify your phone number with the code sent to you.</li>
            <li>Answer the work authorization questions truthfully.</li>
            <li>Describe your expertise and upload your CV.</li>
            <li>Read and accept the terms, privacy policy and contractor agreement.</li>
            <li>Complete the assessment you are given.</li>
            <li>Verify your identity through Persona, using your ID and a selfie.</li>
            <li>Set up your tax form and payout account, then sign the project contract.</li>
          </ol>
          <p>
            Finishing these steps does not guarantee a place. Handshake contacts people when their skills match a project. Its help pages
            currently mention both Deel and Stripe for contracts and payouts, so follow whichever one your own dashboard shows.
          </p>
        </>
      ),
    },
    {
      id: "assessments",
      title: "What the assessments are like",
      body: (
        <>
          <p>
            Handshake describes four kinds: a quiz on the onboarding material, a practice task or sample, a written or skills-based evaluation,
            and a recorded video response. The project decides which you get.
          </p>
          <p>
            Plan to pass the first time. Most failed assessments cannot be retaken, and a request is usually considered only when there was a
            documented technical problem. Failing one does not remove you from the programme, because your profile stays active for other
            projects.
          </p>
          <p>
            Handshake also has a policy on original work that restricts the use of AI chatbots. Read it before you begin. Our guide on{" "}
            <GuideLink slug="how-to-pass-ai-training-assessments">how to pass AI tasking assessments</GuideLink> gives you a method for
            preparing.
          </p>
        </>
      ),
    },
    {
      id: "pay",
      title: "How and when Handshake AI pays",
      body: (
        <p>
          Payouts normally go out by Wednesday afternoon for work done from Monday to Sunday of the week before, and can take about 48 hours to
          process. Some projects follow a different schedule, which appears in the project terms. You work as an independent contractor and no tax
          is withheld, so keep records for your own return. Handshake does not list M-Pesa as a payout method on the pages we checked.
        </p>
      ),
    },
    {
      id: "help",
      title: "How 4LLANKE can help",
      body: (
        <>
          <p>
            If you meet the requirements, or have a genuine invitation, <ServiceLink slug="platform-onboarding" /> takes you through the profile,
            documents and assessment preparation. <ServiceLink slug="account-setup-assistance" /> gives closer personal support through the whole
            application, always in your own identity. If you are already working on projects, <ServiceLink slug="ai-tasking-guidance" /> helps
            you understand instructions and quality standards.
          </p>
          <p>
            If you live in Kenya and have no invitation, these services will not open Handshake AI to you. Read the{" "}
            <GuideLink slug="best-ai-training-platforms-kenya">platforms that accept Kenya</GuideLink> first, then ask us about one of those.
          </p>
        </>
      ),
    },
  ],
  sources: [
    { label: "Handshake: Fellowship work authorization eligibility", href: "https://support.joinhandshake.com/hc/en-us/articles/32245223383703-Fellowship-Work-Authorization-Eligibility" },
    { label: "Handshake AI: Apply to the Fellowship", href: "https://ai-support.joinhandshake.com/articles/32244754462615" },
    { label: "Handshake AI: Onboarding checklist", href: "https://ai-support.joinhandshake.com/articles/32265242654871" },
    { label: "Handshake AI: Assessments", href: "https://ai-support.joinhandshake.com/articles/41129932721431" },
    { label: "Handshake AI: Working from outside the United States", href: "https://ai-support.joinhandshake.com/articles/37145099086743" },
    { label: "Handshake AI: Payments processing", href: "https://support.joinhandshake.com/hc/en-us/articles/32263614087575-Handshake-AI-Payments-Processing" },
  ],
};
