import { services, type FAQ } from "./business";
import { formatPrice } from "@/lib/utils";

export interface FAQGroup {
  id: string;
  title: string;
  items: FAQ[];
}

/** Current catalog price, so answers never drift from the price list. */
const price = (slug: string) => formatPrice(services.find((s) => s.slug === slug)!.price);

/** Questions on /faq. The FAQPage structured data is generated from this same list. */
export const faqGroups: FAQGroup[] = [
  {
    id: "eligibility",
    title: "Platform eligibility",
    items: [
      {
        question: "Can I join Outlier AI from Kenya?",
        answer:
          "Not at the moment. Outlier publishes the countries people may work from, and Kenya was not on that list when we checked on 26 December 2026. Using a VPN to hide your location is against its rules.",
        link: { href: "/guides/how-to-join-outlier-ai-kenya", label: "Read the Outlier guide for Kenya" },
      },
      {
        question: "Can I join Handshake AI from Kenya?",
        answer:
          "Only if Handshake AI invites you. Its open application route is for people with supported US work authorization, and it says international participation is currently invite-only. We checked this on 26 December 2026.",
        link: { href: "/guides/handshake-ai-onboarding-requirements", label: "See the Handshake AI requirements" },
      },
      {
        question: "Which AI training platforms accept people in Kenya?",
        answer:
          "micro1 does not list Kenya among the countries it cannot hire from. CrowdGen, DataAnnotation and Uber AI Solutions need checking at sign-up, because we did not find a public list that confirms Kenya. Outlier, Mercor and new Mindrift registrations are not open to Kenya.",
        link: { href: "/guides/best-ai-training-platforms-kenya", label: "Compare platforms for Kenya" },
      },
      {
        question: "Do I need a degree to do AI training work?",
        answer:
          "Not always. Some projects ask for no degree, while specialist projects may need a bachelor’s, master’s or PhD. Good writing, strong language skills and careful attention to instructions help on almost every project.",
      },
    ],
  },
  {
    id: "onboarding",
    title: "Onboarding and accounts",
    items: [
      {
        question: "What does Platform Onboarding include?",
        answer: `It covers registration requirements, profile setup, assessment preparation, onboarding instructions and finding your way around the platform. It costs ${price("platform-onboarding")}. You must be eligible for the platform you choose.`,
        link: { href: "/services/platform-onboarding", label: "See Platform Onboarding" },
      },
      {
        question: "What is the difference between Platform Onboarding and Account Setup Assistance?",
        answer: `Platform Onboarding (${price("platform-onboarding")}) is step-by-step guidance through the onboarding process. Account Setup Assistance (${price("account-setup-assistance")}) is more personal support for eligible applicants through the whole application, starting with a review of the requirements. In both, the account is yours and in your own identity.`,
        link: { href: "/services/account-setup-assistance", label: "See Account Setup Assistance" },
      },
      {
        question: "What documents do I need for onboarding?",
        answer:
          "Most platforms ask for an up-to-date CV, a valid government ID and a phone number from the country you live in. Some also want a LinkedIn profile or tax details. Upload them only on the platform’s official site. Please do not send us copies of your ID through this website.",
      },
      {
        question: "Do you sell or rent verified accounts?",
        answer:
          "No. We never sell, rent or share platform accounts. You create and run your own account in your own legitimate identity.",
      },
      {
        question: "Do you guarantee approval?",
        answer:
          "No. Each platform decides who it approves. We are independent and not affiliated with or endorsed by Outlier, Handshake AI or any other platform.",
      },
    ],
  },
  {
    id: "assessments",
    title: "Assessments and tasking",
    items: [
      {
        question: "How do I pass an AI training assessment?",
        answer:
          "Complete the training material, read the guidelines twice and follow them exactly. Check facts, and explain each rating with specific evidence from the response. Prepare properly before you begin, because many assessments allow only one attempt.",
        link: { href: "/guides/how-to-pass-ai-training-assessments", label: "Read the assessment guide" },
      },
      {
        question: "Can you take the assessment or do the tasks for me?",
        answer:
          "No. You complete your own assessments and tasks. We explain instructions, workflows and quality expectations so you can do them well yourself.",
      },
      {
        question: "What happens if I fail an assessment?",
        answer:
          "It depends on the platform. Handshake AI says most failed assessments cannot be retaken, but you stay eligible for other projects. DataAnnotation gives one attempt at its Starter Assessment. Never open a second account to try again.",
      },
      {
        question: "Can you guarantee that I will get tasks or a certain income?",
        answer:
          "No. Platforms control how many tasks are available, who gets them and what they pay, and all of that can change at any time. Be careful with anyone who promises you a fixed income.",
      },
    ],
  },
  {
    id: "cv-training",
    title: "CVs and training",
    items: [
      {
        question: "What should an AI training CV include?",
        answer:
          "Lead with the subject you know best, then show proof: what you did, how much and to what standard. Include your languages, education and relevant tools. Keep it to one or two pages, save it as a PDF and make sure it matches your LinkedIn profile.",
        link: { href: "/guides/ai-training-cv-checklist", label: "Use the CV checklist" },
      },
      {
        question: "How much does CV preparation cost?",
        answer: `Professional CV Preparation costs ${price("cv-preparation")}. We build it from your real education, work and skills, and suit it to AI training and remote work applications.`,
        link: { href: "/services/cv-preparation", label: "See CV Preparation" },
      },
      {
        question: "What is vibecoding training?",
        answer: `It teaches you to build websites and apps by describing what you want to an AI tool. You learn to plan, prompt, fix errors and publish. Our training costs ${price("vibecoding-training")}, is taught live over Google Meet and needs no coding background.`,
        link: { href: "/guides/what-is-vibecoding-training", label: "Read about vibecoding training" },
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        question: "Can I pay 4LLANKE by M-Pesa?",
        answer:
          "Yes. We accept M-Pesa, M-Pesa Till, bank transfer and cryptocurrency. You pay only after we have confirmed the service with you. We never ask for your PIN, card details or passwords.",
        link: { href: "/services", label: "See all prices" },
      },
      {
        question: "Do AI training platforms pay directly to M-Pesa?",
        answer:
          "Usually not. They tend to pay through PayPal, Payoneer, Deel or a bank account. You can then move the money to M-Pesa, for example with the official PayPal and M-PESA service. Always check a platform’s payout options for Kenya before you start work.",
        link: { href: "/guides/mpesa-remote-work-kenya", label: "See the routes to M-Pesa" },
      },
      {
        question: "Can someone abroad pay for a relative in Kenya?",
        answer:
          "Yes. A sponsor can choose a service, pay by bank transfer, cryptocurrency or another method we agree, and we arrange the support directly with the recipient. Sponsoring a service does not guarantee platform acceptance, tasks or income.",
        link: { href: "/#sponsor", label: "Sponsor someone" },
      },
    ],
  },
  {
    id: "about",
    title: "Working with 4LLANKE",
    items: [
      {
        question: "Where is 4LLANKE based?",
        answer: "We are based in Nairobi, Kenya, and work with clients online in Kenya and abroad. WhatsApp is the fastest way to reach us.",
        link: { href: "/contact", label: "Contact us" },
      },
    ],
  },
];

export const allFaqs: FAQ[] = faqGroups.flatMap((g) => g.items);
