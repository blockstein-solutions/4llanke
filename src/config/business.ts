/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  4LLANKE — CENTRAL BUSINESS CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Edit this one file to change contact details, prices, services, payment
 *  instructions, founder info and testimonials. Every page reads from here.
 *
 *  Empty strings ("") mean "not configured yet". The site hides or replaces
 *  anything that is empty, so it never shows a broken or invented contact.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Currency = "KES" | "USD";

export type ServiceCategoryId = "training" | "onboarding" | "career" | "consultation";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  blurb: string;
}

export interface Service {
  /** Stable id used in URLs (e.g. /contact?service=ai-training). Don't change once live. */
  slug: string;
  category: ServiceCategoryId;
  title: string;
  /** One-line summary used on cards and price lists. */
  summary: string;
  /** Full description shown on the Services page. */
  description: string;
  /** Optional "what we help with" bullets. */
  includes?: string[];
  /** Optional important notes / limits shown under the card. */
  notes?: string[];
  price: { currency: Currency; amount: number };
  cta: string;
  /** Exact WhatsApp message sent when the visitor clicks the CTA. */
  whatsappMessage: string;
  /** Show a "Popular" badge. */
  featured?: boolean;
  /** Shown on the homepage featured grid / price preview. */
  showOnHome?: boolean;
  /** Content for the service's own page at /services/<slug>. */
  page: {
    /** Browser/search title, without the "| 4LLANKE" suffix. */
    title: string;
    metaDescription: string;
    heading: string;
    /** Who the service suits. */
    suits: string[];
    /** What the customer gets. Falls back to `includes` when omitted. */
    gets?: string[];
    /** Show the notice about platform country rules. */
    eligibilityNotice?: boolean;
    /** Slugs of related guides in src/content/guides. */
    guides: string[];
  };
}

export interface PaymentMethod {
  id: "mpesa" | "mpesaTill" | "bankTransfer" | "cryptocurrency";
  enabled: boolean;
  label: string;
  description: string;
  /**
   * Public payment details (e.g. a Till number). Leave empty — the site then
   * says instructions are shared after confirmation. Never put passwords,
   * PINs or private keys here: this file ships to the browser.
   */
  details: string;
}

export interface Testimonial {
  name: string;
  /** e.g. "AI freelancer, Nairobi" or "Sponsor, London" */
  role: string;
  quote: string;
  /** Optional: service the client used. */
  service?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  /** Optional link shown under the answer. */
  link?: { href: string; label: string };
}

/** Opening line of every WhatsApp message the site pre-fills. Change it here once. */
const whatsappGreeting = "Hello Allano™ 🍉";

export const businessConfig = {
  name: "4LLANKE",
  domain: "https://www.4llanke.app",
  tagline: "Learn. Qualify. Navigate. Grow.",
  location: "Nairobi, Kenya",
  description:
    "4LLANKE is an AI training and freelancing support initiative focused on helping individuals understand and navigate opportunities in the growing AI training industry.",
  descriptionLong: [
    "4LLANKE is an AI training and freelancing support initiative focused on helping individuals understand and navigate opportunities in the growing AI training industry.",
    "We provide practical training, onboarding assistance, tasking guidance, CV preparation, and personalized consultations.",
    "Our goal is to make AI freelancing education and legitimate opportunities easier to understand and navigate for individuals across Africa.",
  ],

  seo: {
    title: "4LLANKE | AI Training, Outlier & Handshake Onboarding in Kenya",
    description:
      "AI training, platform onboarding guidance, tasking support and CV preparation from Nairobi, Kenya. Clear prices from KES 500, payable by M-Pesa.",
    keywords: [
      "AI training Kenya",
      "AI freelancing Kenya",
      "Outlier onboarding assistance",
      "Handshake AI training",
      "AI training platforms",
      "AI tasking guidance",
      "AI freelancing support Africa",
      "AI remote work training",
      "Vibecoding training Kenya",
      "Learn vibecoding",
      "AI prompt writing course",
    ],
  },

  contacts: {
    /**
     * WhatsApp number in international format, digits only, no "+" or spaces.
     * Example format: "2547XXXXXXXX". Leave "" until you have it.
     */
    whatsapp: "254794399846",
    /** Business email, e.g. "hello@4llanke.app". Leave "" until it exists. */
    email: "4llanke@gmail.com",
    /** Typical reply window shown on the Contact page. Keep it honest. */
    /** Opening line used by every pre-filled WhatsApp message. */
    whatsappGreeting,
    responseNote: "We reply to inquiries as soon as we can during business hours (East Africa Time).",
  },

  /** Full profile URLs. Empty links are hidden automatically. */
  socialLinks: {
    instagram: "https://www.instagram.com/4llanke_",
    tiktok: "https://www.tiktok.com/@4llanke_",
    facebook: "https://www.facebook.com/4llanke",
    linkedin: "",
    x: "https://x.com/4llanke",
  },

  /**
   * Contact form delivery.
   *  - mode "preview": no backend. The form validates and offers WhatsApp /
   *    email / copy fallbacks. It never claims a message was sent.
   *  - mode "endpoint": the form POSTs JSON to `endpoint` and shows success
   *    only when that endpoint returns a 2xx response. See README.
   */
  contactForm: {
    mode: "preview" as "preview" | "endpoint",
    endpoint: "",
  },

  paymentNote: "Once your service has been confirmed, our team will provide the appropriate payment instructions.",

  paymentMethods: [
    {
      id: "mpesa",
      enabled: true,
      label: "M-Pesa",
      description: "Send money via M-Pesa using the details we share after confirmation.",
      details: "",
    },
    {
      id: "mpesaTill",
      enabled: true,
      label: "M-Pesa Till Number",
      description: "Lipa na M-Pesa Buy Goods to our business Till.",
      details: "Till Number: 4403049",
    },
    {
      id: "bankTransfer",
      enabled: true,
      label: "Bank Transfer",
      description: "Local or international bank transfer — convenient for sponsors abroad.",
      details: "",
    },
    {
      id: "cryptocurrency",
      enabled: true,
      label: "Cryptocurrency",
      description: "Supported networks and the wallet address are confirmed per payment.",
      details: "",
    },
  ] satisfies PaymentMethod[],

  founder: {
    /** Fill these in to show the founder block on the About page. */
    name: "Allano 🍉",
    role: "Founder | Remote Work & AI Freelancing Specialist",
    /** Paragraphs of your story. */
    bio: [
      "Allano is a digital entrepreneur and remote-work specialist who has been navigating the online work ecosystem since 2023. His journey began on Remotasks, where he gained hands-on experience with online tasking, AI data work, and the evolving opportunities in the digital economy.",
      "Over the years, he has expanded his experience across multiple AI training and freelancing platforms, including Outlier, Handshake AI, Mercor, Micro1, and others. Having personally explored these platforms and their workflows, he understands the challenges people face when trying to get started, find legitimate opportunities, and navigate the world of remote work.",
      "Through his work, Allano aims to make AI training and online work more accessible by helping people understand the platforms, navigate onboarding processes, build the right skills, and approach digital opportunities with realistic expectations. His philosophy is simple: learn the process, understand the opportunity, and work smart.",
    ] as string[],
    /** Path under /public, e.g. "/images/founder.jpg". */
    image: "/images/founder.jpg",
    /** Short, factual experience points. */
    experience: [
      "Remote work and AI tasking since 2023",
      "Experience navigating AI training and data annotation platforms",
      "Familiarity with Outlier, Handshake AI, Mercor, Micro1, Remotasks, and other platforms",
      "AI platform onboarding and account navigation",
      "Remote work guidance, freelancing, and digital opportunities",
      "Helping beginners navigate the online work ecosystem",
    ] as string[],
  },

  /** Add genuine testimonials only (with permission). Section hides when empty. */
  testimonials: [] as Testimonial[],

  /** Platforms we provide independent education about. No affiliation implied. */
  platforms: [
    {
      name: "Outlier",
      note: "Guidance on onboarding steps, dashboards, task instructions and quality expectations.",
    },
    {
      name: "Handshake AI",
      note: "Guidance on profile setup, assessments, project workflows and task instructions.",
    },
  ],

  disclaimer:
    "4LLANKE is an independent AI training and support service. We are not affiliated with or endorsed by Outlier, Handshake AI, or other third-party platforms unless explicitly stated. Platform eligibility, account approval, task availability, and payments are determined by the respective platforms. Clients must follow each platform’s terms, identity requirements, and geographical eligibility rules.",
};

/* ───────────────────────────── SERVICES ───────────────────────────── */

export const serviceCategories: ServiceCategory[] = [
  {
    id: "training",
    label: "Training & Education",
    blurb: "Build practical AI skills — from how AI training work operates to building with AI yourself.",
  },
  {
    id: "onboarding",
    label: "Platform Onboarding & Support",
    blurb: "Guidance through registration, onboarding, dashboards and day-to-day task workflows.",
  },
  {
    id: "career",
    label: "Career Preparation",
    blurb: "Present your skills well for AI training and remote work applications.",
  },
  {
    id: "consultation",
    label: "Consultation & Referrals",
    blurb: "Direct conversations and, where permitted, access to eligible referral opportunities.",
  },
];

export const services: Service[] = [
  {
    slug: "ai-training",
    category: "training",
    title: "AI Training",
    summary: "Understand AI training work, how platforms operate, and how to navigate the ecosystem.",
    description:
      "Practical training designed to help individuals understand AI training opportunities, how AI training platforms operate, and how to navigate the AI freelancing ecosystem.",
    price: { currency: "KES", amount: 2000 },
    cta: "Get AI Training",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in your AI Training service priced at KES 2,000. Kindly share more details.`,
    featured: true,
    showOnHome: true,
    page: {
      title: "AI Training Course in Kenya",
      metaDescription: "Learn how AI training work operates, what platforms expect and how to choose one that accepts your country. KES 2,000, payable by M-Pesa.",
      heading: "AI Training: learn how AI training work really operates",
      suits: [
        "You are new to AI training work and want to understand it before applying anywhere",
        "You have seen platform names online and are not sure which ones are open to you",
        "You are sponsoring a relative who is starting from zero",
      ],
      gets: [
        "A clear picture of what AI training work involves, from rating responses to writing and reviewing examples",
        "How AI training platforms operate, including screening, projects and quality checks",
        "How to navigate the AI freelancing ecosystem and compare platforms",
        "Realistic expectations about eligibility, task availability and pay",
      ],
      guides: ["best-ai-training-platforms-kenya", "mpesa-remote-work-kenya"],
    },
  },
  {
    slug: "ai-tasking-guidance",
    category: "onboarding",
    title: "AI Tasking Guidance",
    summary: "One-to-one help understanding task instructions, workflows and quality expectations.",
    description:
      "Personalized assistance for individuals already registered on AI training platforms such as Outlier and Handshake AI.",
    includes: [
      "Task instructions",
      "Platform workflows",
      "Task dashboards",
      "Quality expectations",
      "Appropriate task completion practices",
    ],
    notes: [
      "This is educational and workflow support. Clients remain responsible for completing their own assigned work unless a platform expressly permits delegated assistance.",
    ],
    price: { currency: "KES", amount: 3000 },
    cta: "Get Tasking Support",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in AI Tasking Guidance priced at KES 3,000. I would like assistance understanding task instructions and platform workflows.`,
    featured: true,
    showOnHome: true,
    page: {
      title: "AI Tasking Guidance for Outlier & Handshake AI",
      metaDescription: "One-to-one help understanding task instructions, dashboards and quality expectations on AI training platforms. KES 3,000. You do your own work.",
      heading: "AI Tasking Guidance: understand the task before you submit it",
      suits: [
        "You are already registered on an AI training platform",
        "You find project guidelines long, unclear or hard to apply",
        "Your reviews keep pointing out problems you do not fully understand",
      ],
      eligibilityNotice: true,
      guides: ["how-to-pass-ai-training-assessments", "outlier-vs-handshake-ai"],
    },
  },
  {
    slug: "platform-onboarding",
    category: "onboarding",
    title: "Platform Onboarding",
    summary: "Step-by-step guidance through registration, profile setup and assessments.",
    description: "Step-by-step guidance through the onboarding process on AI training platforms.",
    includes: [
      "Registration requirements",
      "Profile setup",
      "Assessments",
      "Onboarding instructions",
      "Platform navigation",
    ],
    price: { currency: "KES", amount: 2000 },
    cta: "Start Onboarding",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in Platform Onboarding assistance priced at KES 2,000. Kindly guide me on how to get started.`,
    showOnHome: true,
    page: {
      title: "Platform Onboarding: Outlier, Handshake AI & More",
      metaDescription: "Step-by-step guidance through registration, profile setup and assessments on AI training platforms you are eligible for. KES 2,000, M-Pesa accepted.",
      heading: "Platform Onboarding: get set up properly, step by step",
      suits: [
        "You live in a country your chosen platform accepts",
        "You want to get your profile, documents and preparation right before you apply",
        "You started an application and got stuck part of the way",
      ],
      eligibilityNotice: true,
      guides: ["how-to-join-outlier-ai-kenya", "handshake-ai-onboarding-requirements", "best-ai-training-platforms-kenya"],
    },
  },
  {
    slug: "bms-answers-guidance",
    category: "onboarding",
    title: "BMS & Answers Guidance",
    summary: "Learn to navigate BMS and Answers resources effectively and appropriately.",
    description:
      "Guidance on understanding and using BMS and Answers resources, including how to navigate them effectively and use them appropriately within applicable platform rules.",
    notes: ["Use of any resource must comply with the relevant platform’s rules and terms."],
    price: { currency: "KES", amount: 2000 },
    cta: "Get Guidance",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in BMS & Answers Guidance priced at KES 2,000. Kindly share more information.`,
    page: {
      title: "BMS & Answers Guidance",
      metaDescription: "Guidance on navigating BMS and Answers resources effectively and within platform rules. KES 2,000, payable by M-Pesa. Ask us before you pay.",
      heading: "BMS & Answers Guidance: use resources within the rules",
      suits: [
        "You work with BMS or Answers resources and want to understand how to navigate them",
        "You want to know what appropriate use looks like under your platform’s rules",
      ],
      gets: [
        "An explanation of BMS and Answers resources and how to navigate them",
        "Guidance on using them effectively",
        "Guidance on appropriate use within the rules that apply to your platform",
      ],
      eligibilityNotice: true,
      guides: ["how-to-pass-ai-training-assessments"],
    },
  },
  {
    slug: "account-setup-assistance",
    category: "onboarding",
    title: "Account Setup Assistance",
    summary: "Personal support for eligible applicants through application and account setup.",
    description:
      "Personalized support for eligible applicants who need assistance navigating the application and account setup process on supported AI freelancing platforms.",
    includes: [
      "Eligibility and requirements review",
      "Application guidance",
      "Profile setup assistance",
      "Onboarding guidance",
      "Help understanding platform requirements and next steps",
    ],
    notes: [
      "You must satisfy the platform’s own location, identity, and eligibility requirements. Accounts are created in your own legitimate identity.",
      "This service does not guarantee approval, account activation, access to a platform, availability of paid tasks, or earnings.",
    ],
    price: { currency: "USD", amount: 100 },
    cta: "Request Account Setup Assistance",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in Account Setup Assistance priced at USD 100. I would like to understand the requirements and process.`,
    page: {
      title: "AI Platform Account Setup Assistance",
      metaDescription: "Personal support for eligible applicants through application and account setup, in your own identity. USD 100. Approval is always the platform’s decision.",
      heading: "Account Setup Assistance: personal support for eligible applicants",
      suits: [
        "You meet your chosen platform’s location, identity and eligibility requirements",
        "You want closer, personal support through the whole application",
        "You are applying in your own name with your own documents",
      ],
      eligibilityNotice: true,
      guides: ["handshake-ai-onboarding-requirements", "how-to-join-outlier-ai-kenya"],
    },
  },
  {
    slug: "cv-preparation",
    category: "career",
    title: "Professional CV Preparation",
    summary: "A professional CV tailored for AI training and remote work applications.",
    description:
      "Preparation and optimization of a professional CV suitable for AI training opportunities, remote freelancing roles, and relevant online work applications.",
    price: { currency: "KES", amount: 1000 },
    cta: "Get Your CV",
    whatsappMessage:
      `${whatsappGreeting}, I would like to get my professional CV prepared. I am interested in your CV Preparation service priced at KES 1,000.`,
    showOnHome: true,
    page: {
      title: "AI Training CV Preparation in Kenya",
      metaDescription: "A professional CV tailored for AI training and remote work applications, prepared for KES 1,000 and payable by M-Pesa. See what to send us.",
      heading: "Professional CV Preparation for AI training and remote work",
      suits: [
        "Your current CV was written for local office jobs",
        "You have real skills but struggle to present them for remote roles",
        "You are about to apply and want your CV ready first",
      ],
      gets: [
        "A professional CV prepared or improved from your real education, work and skills",
        "Wording and structure suited to AI training and remote freelancing applications",
        "Your strongest relevant experience placed where reviewers will see it",
      ],
      guides: ["ai-training-cv-checklist", "best-ai-training-platforms-kenya"],
    },
  },
  {
    slug: "direct-project-referrals",
    category: "consultation",
    title: "Direct Project Referrals",
    summary: "Access to an eligible, available referral opportunity where referrals are permitted.",
    description:
      "Access to an eligible, available referral opportunity for a direct AI training project where referral participation is permitted.",
    notes: [
      "Project availability, acceptance, and task allocation are determined by the relevant platform. Purchasing this service does not guarantee a project or work.",
      "If 4LLANKE receives a referral incentive for an opportunity, we tell you before you proceed.",
    ],
    price: { currency: "KES", amount: 500 },
    cta: "Request a Referral",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in Direct Project Referrals priced at KES 500. Kindly let me know if there are currently any eligible opportunities available.`,
    page: {
      title: "AI Training Project Referrals",
      metaDescription: "Ask about eligible AI training referral opportunities where the platform permits referrals. KES 500. Availability is confirmed before you pay.",
      heading: "Direct Project Referrals: ask what is open and eligible",
      suits: [
        "You already understand AI training work and have a CV ready",
        "You meet the country and skill requirements of the project",
        "You accept that the platform makes the final decision",
      ],
      gets: [
        "Confirmation of whether an eligible referral opportunity is currently available",
        "Access to that referral opportunity where the platform permits referrals",
        "Disclosure before you proceed if 4LLANKE receives a referral incentive",
      ],
      eligibilityNotice: true,
      guides: ["best-ai-training-platforms-kenya"],
    },
  },
  {
    slug: "one-on-one-consultation",
    category: "consultation",
    title: "One-on-One Consultation",
    summary: "A personal session to work through your questions about AI freelancing.",
    description: "A personalized consultation session for individuals who need guidance on:",
    includes: [
      "AI freelancing opportunities",
      "Platform requirements",
      "Onboarding challenges",
      "Tasking workflows",
      "AI training",
      "Related questions",
    ],
    price: { currency: "KES", amount: 1000 },
    cta: "Book a Consultation",
    whatsappMessage:
      `${whatsappGreeting}, I would like to book a One-on-One Consultation priced at KES 1,000. Kindly share the available options.`,
    showOnHome: true,
    page: {
      title: "One-on-One AI Freelancing Consultation",
      metaDescription: "Talk through platform requirements, onboarding problems and next steps in a personal consultation. KES 1,000, payable by M-Pesa.",
      heading: "One-on-One Consultation: get answers about your own situation",
      suits: [
        "You are not sure which platform or service fits you",
        "You have a specific problem you want to talk through",
        "You are abroad and planning support for someone in Kenya",
      ],
      guides: ["best-ai-training-platforms-kenya", "mpesa-remote-work-kenya"],
    },
  },
  {
    slug: "vibecoding-training",
    category: "training",
    title: "Vibecoding Training",
    summary: "Learn to build apps and websites by prompting AI — no coding background needed.",
    description:
      "Practical, hands-on training in vibecoding: building real software by describing what you want to an AI coding assistant. You learn how to write clear prompts, guide the AI step by step, fix problems when things break, and turn the skill into something you can offer to clients.",
    includes: [
      "How to write clear, effective prompts",
      "Turning an idea into a working app or website with AI tools",
      "Planning features and structuring a project",
      "Debugging and fixing errors with AI",
      "Putting your project online",
      "Offering vibecoding as a freelance skill",
    ],
    notes: [
      "This is training in a skill. Income and client work depend on your own effort and the market, and are not guaranteed.",
    ],
    price: { currency: "USD", amount: 50 },
    cta: "Learn Vibecoding",
    whatsappMessage:
      `${whatsappGreeting}, I am interested in Vibecoding Training priced at USD 50. Kindly share more details on how it works and how to get started.`,
    showOnHome: true,
    page: {
      title: "Vibecoding Training: Build Apps with AI",
      metaDescription: "Live, practical vibecoding training over Google Meet. Learn to plan, prompt, debug and publish a website or app with AI. USD 50, no coding needed.",
      heading: "Vibecoding Training: build real apps by working with AI",
      suits: [
        "You have an idea for a website or app and no coding background",
        "You want a practical digital skill you can use from Kenya or anywhere else",
        "You have tried AI coding tools and got stuck when something broke",
      ],
      guides: ["what-is-vibecoding-training"],
    },
  },
];

/* ─────────────────────────────── FAQ ─────────────────────────────── */

export const faqs: FAQ[] = [
  {
    question: "What is AI training?",
    answer:
      "AI training work involves people helping improve AI systems — for example by rating responses, writing or reviewing examples, labelling data, or following detailed task guidelines. Platforms such as Outlier and Handshake AI offer this kind of remote work to eligible contributors. We help you understand how it works and what is expected.",
  },
  {
    question: "What services does 4LLANKE offer?",
    answer:
      "We offer AI training, AI tasking guidance, platform onboarding guidance, BMS & Answers guidance, account setup assistance for eligible applicants, professional CV preparation, direct project referrals where permitted, one-on-one consultations, and Vibecoding Training. All prices are listed on our Services page.",
  },
  {
    question: "Do I need an existing AI platform account?",
    answer:
      "No. Our AI training, CV preparation and consultations are useful whether or not you have an account. Tasking guidance is designed for people who are already registered on a platform.",
  },
  {
    question: "Can you help me register on AI platforms?",
    answer:
      "Yes — we guide eligible applicants through registration, profile setup and onboarding. You create and operate the account yourself, in your own legitimate identity, and only on platforms where you meet the location, identity and eligibility requirements.",
  },
  {
    question: "Can you guarantee that I will get tasks?",
    answer:
      "No. Task availability and allocation are controlled entirely by each platform and can change at any time. We help you understand the work and prepare well, but no one can honestly guarantee tasks or earnings.",
  },
  {
    question: "Can someone abroad sponsor training for a relative?",
    answer:
      "Yes. A sponsor can contact us, choose a service for a family member or someone they support, and pay on their behalf. We then arrange the support directly with the recipient. Sponsoring a service does not guarantee employment, platform acceptance, tasks or income.",
  },
  {
    question: "How do I pay?",
    answer:
      "We accept M-Pesa, M-Pesa Till, bank transfer and cryptocurrency. Once your service is confirmed, we share the appropriate payment instructions. We never ask for card details, PINs or passwords.",
  },
  {
    question: "Can you help me understand tasks on Outlier or Handshake AI?",
    answer:
      "Yes. Our AI Tasking Guidance helps registered contributors understand task instructions, dashboards, workflows and quality expectations. It is educational support — you remain responsible for completing your own work, in line with the platform’s rules.",
  },
  {
    question: "Do you guarantee platform approval?",
    answer:
      "No. Approval and account activation are decided solely by each platform. We are independent and not affiliated with or endorsed by Outlier, Handshake AI or other platforms.",
  },
  {
    question: "How do I get started?",
    answer:
      "Browse our services, pick the one that fits, and message us on WhatsApp or through the contact form. We will explain the requirements and next steps, then share payment instructions once the service is confirmed.",
  },
];

export const contactFaqs: FAQ[] = [
  {
    question: "What should I include in my message?",
    answer:
      "The service you’re interested in, which platform (if any) you are using, and a short description of what you need help with. If you’re sponsoring someone, mention where they are based.",
  },
  {
    question: "What will you never ask me for?",
    answer:
      "We will never ask for your platform passwords, login or verification codes, bank or M-Pesa PINs, or copies of identity documents through this website.",
  },
  {
    question: "When do I pay?",
    answer:
      "Only after we have discussed your needs and confirmed the service. We then share payment instructions for M-Pesa, Till, bank transfer or cryptocurrency.",
  },
];
