import type { Guide } from "./types";
import { Ext, GuideLink, ServiceLink } from "./parts";

export const vibecoding: Guide = {
  slug: "what-is-vibecoding-training",
  topic: "Vibecoding",
  title: "What is vibecoding training?",
  metaTitle: "What Is Vibecoding Training? A Beginner’s Guide",
  metaDescription:
    "Vibecoding means building software by telling an AI what you want. See what training covers, what you can build, the risks and how to judge a course.",
  summary: "What vibecoding means, what a good course teaches, what beginners can build and where the limits are.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["vibecoding-training", "one-on-one-consultation"],
  related: ["mpesa-remote-work-kenya", "best-ai-training-platforms-kenya", "ai-training-cv-checklist"],
  quickAnswer: (
    <>
      <p>
        <strong>Vibecoding training teaches you to build websites and apps by describing what you want to an AI tool.</strong> You learn to plan a
        project, write clear prompts, test the result, fix problems and put it online. You do not need a coding background to begin.
      </p>
      <p>
        It is different from AI training work, where you are paid to help improve an AI system. In vibecoding, the AI is your tool and the
        product is yours.
      </p>
    </>
  ),
  sections: [
    {
      id: "meaning",
      title: "What vibecoding means",
      body: (
        <>
          <p>
            Andrej Karpathy, a co-founder of OpenAI, coined “vibe coding” in February 2025. He was describing a way of working where you tell an AI
            what you want, accept the code it writes and steer by looking at the result. People write it as one word or two.
          </p>
          <p>
            In everyday use it now covers most building with AI tools, from someone making a first landing page to a developer speeding up routine
            work. The common thread is that you give instructions in ordinary language and the AI writes most of the code.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "What it looks like in practice",
      body: (
        <>
          <p>Imagine you want a booking page for a salon in Nakuru. The work goes something like this:</p>
          <ol>
            <li>You write down what the page must do: show services and prices, and let a customer request a time on WhatsApp.</li>
            <li>You ask the AI tool to build a first version, with details about the business and the look you want.</li>
            <li>You open it on a phone and notice that the prices overlap and one button does nothing.</li>
            <li>You describe each problem precisely, one at a time, and test after every change.</li>
            <li>You publish it, then check it again on a real phone with mobile data.</li>
          </ol>
          <p>The third and fourth steps take the most time. They are also where people without training tend to give up.</p>
        </>
      ),
    },
    {
      id: "what-you-learn",
      title: "What good training covers",
      body: (
        <ul>
          <li>
            <strong>Planning.</strong> Turning an idea into a short list of features, and choosing what to leave out of version one.
          </li>
          <li>
            <strong>Prompting.</strong> Giving context, limits and examples so the AI builds what you meant.
          </li>
          <li>
            <strong>Working in small steps.</strong> Making one change at a time and saving versions you can go back to.
          </li>
          <li>
            <strong>Debugging.</strong> Reading an error, describing it properly and knowing when to start a section again.
          </li>
          <li>
            <strong>Publishing.</strong> Putting the project online and connecting a domain.
          </li>
          <li>
            <strong>Safety.</strong> Keeping passwords and API keys out of public code, and handling customer data with care.
          </li>
        </ul>
      ),
    },
    {
      id: "what-you-can-build",
      title: "What a beginner can build",
      body: (
        <>
          <p>
            Good first projects are small and useful: a personal portfolio, a landing page for a local business, a price calculator, an event page
            or a simple tool for your own work. Finish one of these before you attempt anything with user accounts.
          </p>
          <p>
            Leave payment systems, medical records and anything holding sensitive data until you have real experience or a developer to review your
            work.
          </p>
        </>
      ),
    },
    {
      id: "limits",
      title: "The limits and risks",
      body: (
        <>
          <p>
            AI-written code can look finished and still be wrong. Software engineer{" "}
            <Ext href="https://martinfowler.com/bliki/VibeCoding.html">Martin Fowler</Ext> warns that security is among the most serious risks,
            particularly when software is widely used or touches sensitive information. In practice:
          </p>
          <ul>
            <li>Test everything yourself, including what happens when someone enters the wrong thing.</li>
            <li>Never paste passwords, API keys or customer data into a prompt or a public project.</li>
            <li>Ask an experienced developer to review anything that handles money or personal data.</li>
            <li>Check what your tools cost each month before you promise a client a price.</li>
          </ul>
          <p>
            Vibecoding also does not replace learning how software works. The more you understand, the better your instructions become.
          </p>
        </>
      ),
    },
    {
      id: "earning",
      title: "Can you earn from it?",
      body: (
        <>
          <p>
            Some people use the skill to offer simple websites, landing pages or internal tools to small businesses. Others use it to launch their
            own idea or to improve in their current job. Your income depends on finding clients, delivering reliably and supporting what you
            build. No course can guarantee that.
          </p>
          <p>
            Start by building something free or low-cost for a business you know, then use it as proof. Local clients can pay you directly by
            M-Pesa. For overseas payments, read our guide to <GuideLink slug="mpesa-remote-work-kenya">remote work and M-Pesa</GuideLink>.
          </p>
        </>
      ),
    },
    {
      id: "choose-course",
      title: "How to judge a vibecoding course",
      body: (
        <ul>
          <li>Will you build and publish a real project, or only watch someone else do it?</li>
          <li>Can the teacher show something they built this way?</li>
          <li>Does it cover fixing errors and basic security?</li>
          <li>Are the price and any extra tool subscriptions clear before you pay?</li>
          <li>Does it promise income? If it does, look elsewhere.</li>
        </ul>
      ),
    },
    {
      id: "help",
      title: "Vibecoding training with 4LLANKE",
      body: (
        <>
          <p>
            Our <ServiceLink slug="vibecoding-training" /> is taught live over Google Meet, so you can join from Kenya or anywhere else. It covers
            writing prompts, planning features, turning an idea into a working app or website, fixing errors with AI, putting your project online
            and offering the skill as a freelancer. You can see the approach at work on this website, which was built the same way.
          </p>
          <p>
            You do not need to know how to code. Before you book, ask us which tools you will use, what they cost and how sessions are arranged. If
            you are not sure it is right for you, start with a <ServiceLink slug="one-on-one-consultation" />.
          </p>
        </>
      ),
    },
  ],
  sources: [
    { label: "Cloudflare: What is vibe coding?", href: "https://www.cloudflare.com/learning/ai/ai-vibe-coding/" },
    { label: "Martin Fowler: Vibe Coding", href: "https://martinfowler.com/bliki/VibeCoding.html" },
    { label: "MIT Technology Review: What is vibe coding, exactly?", href: "https://www.technologyreview.com/2025/04/16/1115135/what-is-vibe-coding-exactly/" },
  ],
};
