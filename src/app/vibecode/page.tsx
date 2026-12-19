import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { getVibecodeCheckout } from "@/lib/vibecode-checkout";
import styles from "./vibecode.module.css";

const title = "How to Vibecode an Idea Into a $1M Company";
const description =
  "Allan’s guide to testing an app idea, building a first version with AI and selling a paid pilot. Includes ten AI prompts and a seven-day validation sprint.";
const cover = "/vibecode/cover.webp";
const sample = "/vibecode/free-preview.pdf";
const price = "KSh 1,500";
const canonical = "/vibecode";
const checkout = getVibecodeCheckout();

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    type: "book",
    url: canonical,
    title,
    description,
    images: [{ url: cover, width: 600, height: 856, alt: title }],
  },
  twitter: { card: "summary", title, description, images: [cover] },
  robots: checkout.mode === "live" && checkout.href
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const topics = [
  {
    title: "Find a problem worth solving",
    text: "Interview buyers about the last time the problem happened. Use what you hear to write a pilot offer people can react to.",
  },
  {
    title: "Build one useful workflow",
    text: "Use the product brief and ten AI prompts to plan the first build, review the code changes and test the result.",
  },
  {
    title: "Work out what it takes to grow",
    text: "Use the pricing and revenue examples to calculate how many customers you need and how churn affects the business.",
  },
];

const questions = [
  {
    question: "Who is the ebook for?",
    answer:
      "Creators, freelancers and first-time software founders who have an app idea. You can start with a customer interview and follow the book into your first AI-assisted build.",
  },
  {
    question: "What does the $1M in the title mean?",
    answer:
      "The book models the prices, customer counts and retention it would take to reach US$1 million in annual business revenue. Actual results depend on demand, execution and costs.",
  },
  {
    question: "How will I receive the ebook?",
    answer:
      "After checkout confirms payment, Paystack opens your download page and puts the link in your receipt. The 24-page PDF opens on a phone or computer.",
  },
];

function PurchaseButton() {
  if (!checkout.href) return null;

  return (
    <ButtonLink href={checkout.href} external target="_self" size="lg">
      {checkout.mode === "test" ? "Open test checkout" : "Get the ebook"} · {price}
      <ArrowRight aria-hidden="true" size={18} />
    </ButtonLink>
  );
}

export default function VibecodePage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.hero} on-dark bg-grid-dark`} aria-labelledby="vibecode-heading">
        <div className={`container-page ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={`eyebrow ${styles.heroLabel}`}>Digital ebook by Allan (@4llanke)</p>
            <h1 id="vibecode-heading">Build your first app with AI.</h1>
            <p className={styles.bookTitle}>{title}</p>
            <p className={styles.intro}>
              Find out who needs your idea, build a version they can try and offer your first paid pilot.
              Follow a worked example and use the same steps on your own app.
            </p>
            <div className={styles.actions}>
              <PurchaseButton />
              <ButtonLink
                href={sample}
                external={false}
                target="_blank"
                rel="noopener noreferrer"
                variant={checkout.href ? "outlineLight" : "light"}
                size="lg"
              >
                <BookOpen aria-hidden="true" size={18} />
                Read the free preview
              </ButtonLink>
            </div>
            <p className={styles.purchaseNote}>
              {checkout.mode === "test" && checkout.href
                ? "Test mode. Use Paystack test payment details."
                : `${price} one time · 24-page PDF${checkout.href ? "" : " · Checkout is being set up"}`}
            </p>
          </div>
          <div className={styles.coverFrame}>
            <Image
              src={cover}
              width={600}
              height={856}
              alt={`Cover of ${title}`}
              sizes="(max-width: 720px) 75vw, 340px"
              preload
              className={styles.cover}
            />
          </div>
        </div>
      </section>

      <section className={`container-page ${styles.section}`} aria-labelledby="vibecode-contents">
        <h2 id="vibecode-contents">What you’ll do with the book</h2>
        <div className={styles.topicGrid}>
          {topics.map((topic) => (
            <article className={styles.topic} key={topic.title}>
              <Check aria-hidden="true" size={22} />
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.previewBand}>
          <div>
            <h3>Read four pages for free</h3>
            <p>See the problem checklist, a copy-ready prompt and the brief for a first app workflow.</p>
          </div>
          <ButtonLink href={sample} external={false} target="_blank" rel="noopener noreferrer" variant="secondary">
            <FileText aria-hidden="true" size={18} />
            Open sample PDF
          </ButtonLink>
        </div>
      </section>

      <section className={`container-page ${styles.faqSection}`} aria-labelledby="vibecode-faq">
        <h2 id="vibecode-faq">Common questions</h2>
        <div className={styles.faq}>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className={styles.lastAction}>
          <PurchaseButton />
          <Link href="/contact">Contact 4LLANKE</Link>
        </div>
      </section>
    </div>
  );
}
