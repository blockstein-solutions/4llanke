import type { Guide } from "./types";
import { Ext, GuideLink, ServiceLink, Table } from "./parts";

export const mpesaRemoteWork: Guide = {
  slug: "mpesa-remote-work-kenya",
  topic: "Getting paid",
  title: "M-Pesa remote work opportunities in Kenya: what pays and how it reaches you",
  metaTitle: "M-Pesa Remote Work in Kenya: How You Get Paid",
  metaDescription:
    "Remote work options in Kenya and the real routes from PayPal, Deel or a bank account to M-Pesa. Includes Safaricom’s PayPal steps and scam warnings.",
  summary: "Which kinds of remote work are realistic from Kenya, and how the money gets from an international platform to your phone.",
  published: "2026-12-26",
  updated: "2026-12-26",
  services: ["ai-training", "one-on-one-consultation", "vibecoding-training"],
  related: ["best-ai-training-platforms-kenya", "ai-training-cv-checklist", "remote-ai-training-jobs-by-country"],
  quickAnswer: (
    <>
      <p>
        <strong>Most international platforms do not pay straight to M-Pesa.</strong> They pay to PayPal, Payoneer, Deel or a bank account, and you
        move the money to M-Pesa from there. PayPal has an official withdrawal service with Safaricom.
      </p>
      <p>
        Local clients are different. Someone in Kenya who hires you directly can simply pay you by M-Pesa.
      </p>
    </>
  ),
  sections: [
    {
      id: "types-of-work",
      title: "Remote work you can realistically do from Kenya",
      body: (
        <>
          <ul>
            <li>
              <strong>AI training and evaluation.</strong> Rating AI answers, writing examples or labelling data. Check the country rules first,
              because several big platforms do not accept Kenya. Our{" "}
              <GuideLink slug="best-ai-training-platforms-kenya">platform comparison</GuideLink> shows which ones might.
            </li>
            <li>
              <strong>Freelance services.</strong> Writing, design, translation, bookkeeping, virtual assistance and social media management for
              clients in Kenya or abroad.
            </li>
            <li>
              <strong>Transcription and language work.</strong> Useful if you type accurately or speak several Kenyan languages well.
            </li>
            <li>
              <strong>Building websites and small apps.</strong> AI tools have made this easier to start. See{" "}
              <GuideLink slug="what-is-vibecoding-training">what vibecoding training involves</GuideLink>.
            </li>
            <li>
              <strong>Remote employment.</strong> Customer support, sales and technical roles with a contract and a monthly salary.
            </li>
          </ul>
          <p>
            If you need money this week, a local client is usually the quicker route. Platform applications, identity checks and first payouts all
            take time.
          </p>
        </>
      ),
    },
    {
      id: "routes",
      title: "The main payment routes to M-Pesa",
      body: (
        <>
          <Table
            caption="How remote earnings can reach M-Pesa"
            head={["You are paid by", "How it gets to M-Pesa", "Check first"]}
            rows={[
              ["PayPal", "Withdraw through the official PayPal and M-PESA service", "Your balance must be in US dollars. Compare the exchange rate"],
              ["Deel", "Withdraw using an option offered for Kenya, then move it on if needed", "Which methods your Deel account shows, and their fees"],
              ["Payoneer", "Withdraw to a Kenyan bank account, then transfer to M-Pesa", "Fees at both steps"],
              ["Bank transfer", "Move it from your bank to M-Pesa through the bank’s app or USSD", "Charges for incoming foreign transfers"],
              ["A local client", "Direct M-Pesa payment", "Agree a deposit before you start"],
            ]}
          />
          <p>
            micro1 pays through Deel, DataAnnotation pays through PayPal, and CrowdGen offers several methods depending on your country. Look at
            the payout page of any platform before you do unpaid tests for it.
          </p>
        </>
      ),
    },
    {
      id: "paypal",
      title: "How to move PayPal money to M-Pesa",
      body: (
        <>
          <p>
            Safaricom explains the service on its <Ext href="https://safaricom.co.ke/media-center-landing/frequently-asked-questions/m-pesa-paypal-service">M-PESA PayPal page</Ext>.
            In outline:
          </p>
          <ol>
            <li>Make sure you have your own PayPal account and a registered M-PESA line.</li>
            <li>Link the two through the official service, using the code Safaricom sends to your phone.</li>
            <li>Convert any other currency in PayPal to US dollars. Withdrawals are in dollars only.</li>
            <li>Enter the amount, then check the exchange rate, the charges and the estimated arrival time.</li>
            <li>Confirm. Safaricom says funds arrive within two hours to three calendar days, depending on the amount.</li>
          </ol>
          <p>
            Since July 2025 you can also do this inside the M-PESA app. Use the app or the official site only, and use the same name on both
            accounts. Transaction limits apply, so check the current ones with Safaricom before you move a large amount.
          </p>
        </>
      ),
    },
    {
      id: "costs",
      title: "What it really costs",
      body: (
        <>
          <p>
            The visible fee is only part of the cost. The exchange rate can take more than the withdrawal charge does. Before you confirm, compare
            the rate you are offered with the day’s market rate, and work out what you will receive in shillings.
          </p>
          <p>
            Moving one larger amount often costs less than several small ones. Keep a record of every payment as well. Income from abroad can be
            taxable in Kenya, so check your position with the KRA or an accountant.
          </p>
        </>
      ),
    },
    {
      id: "scams",
      title: "“M-Pesa jobs” that are really scams",
      body: (
        <>
          <p>Many adverts use the words “M-Pesa” and “online job” because they get attention. Be careful when you see:</p>
          <ul>
            <li>A fee to “activate” an account or “unlock” your withdrawals</li>
            <li>A promised daily amount for liking videos or clicking adverts</li>
            <li>Earnings that depend mostly on recruiting other people</li>
            <li>A request for your M-PESA PIN, an SMS code or your ID photos over WhatsApp</li>
            <li>Tasks that ask you to receive money and send it on to someone else, which can involve you in fraud</li>
            <li>An offer to rent or buy a “verified” AI training account</li>
          </ul>
          <p>Real clients pay you. Nobody ever needs your PIN to send you money.</p>
        </>
      ),
    },
    {
      id: "start",
      title: "A sensible way to start",
      body: (
        <ol>
          <li>Choose one skill you can already show, even at a small scale.</li>
          <li>Prepare a CV or two work samples. Use our <GuideLink slug="ai-training-cv-checklist">CV checklist</GuideLink>.</li>
          <li>Set up your payment route and test it with a small amount.</li>
          <li>Apply to a few places that accept Kenya, and speak to local businesses at the same time.</li>
          <li>Track what you earn per hour after fees. Drop anything that is not worth it.</li>
        </ol>
      ),
    },
    {
      id: "help",
      title: "How 4LLANKE can help",
      body: (
        <p>
          We are based in Nairobi, and you can pay for our services by M-Pesa once we have confirmed them with you.{" "}
          <ServiceLink slug="ai-training" /> introduces AI training work and how to choose a platform. A{" "}
          <ServiceLink slug="one-on-one-consultation" /> is a good fit if you want advice on your own situation, including payment routes. If you
          would rather build something, look at <ServiceLink slug="vibecoding-training" />. We teach and guide. We do not promise jobs or income.
        </p>
      ),
    },
  ],
  sources: [
    { label: "Safaricom: M-PESA PayPal service", href: "https://safaricom.co.ke/media-center-landing/frequently-asked-questions/m-pesa-paypal-service" },
    { label: "TechCabal: PayPal withdrawals added to the M-PESA app (July 2025)", href: "https://techcabal.com/2025/07/23/safaricom-adds-paypal-to-m-pesa-app/" },
    { label: "micro1: Contributor FAQs (pay and Deel)", href: "https://library.micro1.ai/working/faqs" },
    { label: "DataAnnotation: FAQs (PayPal)", href: "https://dataannotation.tech/faqs" },
    { label: "CrowdGen: Payments", href: "https://crowdgen.com/payments" },
  ],
};
