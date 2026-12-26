import type { Guide } from "./types";
import { GuideLink, ServiceLink } from "./parts";

export const passAssessments: Guide = {
  slug: "how-to-pass-ai-training-assessments",
  topic: "Assessments",
  title: "How to pass AI tasking assessments",
  metaTitle: "How to Pass AI Tasking Assessments",
  metaDescription:
    "A practical method for AI training assessments: read the guidelines, rate responses fairly, check facts and write clear justifications. With an example.",
  summary: "What assessors look for, how to prepare honestly, and a worked example of a strong rating explanation.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["ai-tasking-guidance", "platform-onboarding"],
  related: ["ai-training-cv-checklist", "best-ai-training-platforms-kenya", "outlier-vs-handshake-ai"],
  quickAnswer: (
    <>
      <p>
        <strong>Read the guidelines twice, apply them exactly, check every fact and explain each rating with evidence.</strong> Most assessments
        test whether you follow instructions carefully. Your personal opinion of the answer matters much less.
      </p>
      <p>
        Prepare as if you have one attempt. DataAnnotation allows no retakes, and Handshake AI says most failed assessments cannot be repeated.
      </p>
    </>
  ),
  sections: [
    {
      id: "types",
      title: "The assessments you are likely to meet",
      body: (
        <>
          <p>The names differ between platforms, but most tests fall into a few types:</p>
          <ul>
            <li>
              <strong>Guideline quiz.</strong> Questions that check whether you read the project instructions.
            </li>
            <li>
              <strong>Response comparison.</strong> You see two AI answers, choose the better one and say why.
            </li>
            <li>
              <strong>Writing task.</strong> You write or improve a prompt, an answer or an explanation.
            </li>
            <li>
              <strong>Subject test.</strong> Questions in a field you claimed, such as coding, maths, law or a language.
            </li>
            <li>
              <strong>Interview or video response.</strong> You explain your background or reasoning out loud, sometimes to an AI interviewer.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "before",
      title: "Before you start",
      body: (
        <ol>
          <li>
            <strong>Finish every training module.</strong> Quiz questions usually come straight from them.
          </li>
          <li>
            <strong>Make your own one-page summary.</strong> Write down the rating scale, the order of priorities and anything that causes an
            automatic fail. Keep it open beside you during the test.
          </li>
          <li>
            <strong>Practise on ordinary AI answers.</strong> Ask a free chatbot the same question twice, compare the two replies against your
            instructions and write a three-sentence explanation of which is better.
          </li>
          <li>
            <strong>Pick your strongest subjects.</strong> Claiming a skill you cannot show only gets you a test you will fail.
          </li>
          <li>
            <strong>Protect your time.</strong> Choose a quiet hour or two. Charge your laptop, and have a data bundle ready in case the Wi-Fi
            drops.
          </li>
          <li>
            <strong>Check what tools are allowed.</strong> Some projects let you search the web. Many forbid AI chatbots.
          </li>
        </ol>
      ),
    },
    {
      id: "comparison",
      title: "How to judge two AI responses",
      body: (
        <>
          <p>Follow the project’s own order of priorities if it gives one. If it does not, this order works well:</p>
          <ol>
            <li>
              <strong>Instructions.</strong> List everything the user asked for, including length, format and tone. Tick off what each response
              did.
            </li>
            <li>
              <strong>Accuracy.</strong> Check names, dates, figures and calculations. A confident tone proves nothing.
            </li>
            <li>
              <strong>Safety.</strong> Look for advice that could cause harm.
            </li>
            <li>
              <strong>Usefulness.</strong> Ask which answer would actually solve the person’s problem.
            </li>
            <li>
              <strong>Clarity.</strong> Compare structure and wording last.
            </li>
          </ol>
          <p>
            Two traps catch many beginners. One is preferring the longer answer because it looks more thorough. The other is preferring the one
            that sounds friendlier when it contains an error.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "An example of a strong explanation",
      body: (
        <>
          <p>
            Suppose the user asks: “List three benefits of drinking water, in one sentence each.” Response A gives three single-sentence benefits.
            Response B gives five benefits in long paragraphs.
          </p>
          <p>
            <strong>Weak:</strong> “A is better because it is clear and helpful.”
          </p>
          <p>
            <strong>Strong:</strong> “Response A is better because it follows both limits in the prompt: three benefits, one sentence each.
            Response B is accurate, but it lists five benefits and uses several sentences for each, so it misses both limits. Its extra detail was
            not requested.”
          </p>
          <p>
            The strong version names the requirement, points to what each response did and weighs the difference. A reviewer can check every claim
            in it. Write yours the same way, and keep it to a few specific sentences.
          </p>
        </>
      ),
    },
    {
      id: "writing",
      title: "Getting the writing right",
      body: (
        <>
          <p>
            Clear English matters more than impressive English. Use short sentences, name the thing you are describing and read your answer aloud
            before you submit it. If a platform asks for US spelling, use it throughout.
          </p>
          <p>
            For a spoken interview, prepare two short stories about work you have done: the problem, what you did and the result. Speak at a normal
            pace. It is fine to pause and think.
          </p>
        </>
      ),
    },
    {
      id: "mistakes",
      title: "Mistakes that get people rejected",
      body: (
        <ul>
          <li>Skimming the guidelines and relying on what worked on another project</li>
          <li>Racing the clock when the test does not reward speed</li>
          <li>Pasting in text from an AI chatbot when the project forbids it</li>
          <li>Buying or sharing answers, or letting someone else sit the test</li>
          <li>Leaving explanations vague or copying the same one into every task</li>
          <li>Taking the test on a VPN or from a country the platform does not accept</li>
        </ul>
      ),
    },
    {
      id: "if-you-fail",
      title: "What to do if you fail",
      body: (
        <>
          <p>
            One failed assessment usually closes that project, not your whole account. Handshake AI, for example, says your profile stays active
            for other projects. Do not open a second account.
          </p>
          <p>
            Write down what you remember while it is fresh, and compare it with the guidelines. If something broke, contact support the same day
            with the project name, the time and a screenshot, if the rules let you take one. Then prepare for the next opportunity.
          </p>
        </>
      ),
    },
    {
      id: "help",
      title: "Getting support without breaking the rules",
      body: (
        <>
          <p>
            <ServiceLink slug="ai-tasking-guidance" /> gives registered contributors one-to-one help understanding instructions, workflows and
            quality expectations. <ServiceLink slug="platform-onboarding" /> covers assessment preparation as part of getting set up. In both
            cases we explain and you do the work. We do not sit assessments for anyone.
          </p>
          <p>
            Project guidelines are often confidential, so do not send us screenshots or documents that your platform tells you to keep private. We
            can explain the skill without them. If you have not chosen a platform yet, start with the{" "}
            <GuideLink slug="best-ai-training-platforms-kenya">platforms that accept Kenya</GuideLink>.
          </p>
        </>
      ),
    },
  ],
  sources: [
    { label: "Handshake AI: Assessments", href: "https://ai-support.joinhandshake.com/articles/41129932721431" },
    { label: "DataAnnotation: FAQs (Starter Assessment rules)", href: "https://dataannotation.tech/faqs" },
    { label: "Outlier: Frequently asked questions", href: "https://outlier.ai/faq" },
  ],
};
