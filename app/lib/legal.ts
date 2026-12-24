import { CONTACT_EMAIL, OPERATOR_COUNTRY, OPERATOR_NAME } from "./site";

// Change this date whenever the policy text changes (set it to the day it goes live).
export const PRIVACY_UPDATED = "December 24, 2026";

export type LegalSection = {
  heading: string;
  /** Paragraphs shown in order. */
  paragraphs?: string[];
  /** Bullet list shown after the paragraphs. */
  bullets?: string[];
  /** Optional link shown at the end of the section. */
  link?: { href: string; label: string };
  /** Optional email address shown as a mailto link. */
  email?: string;
};

export const privacyIntro =
  "This page explains what information DevToolbox handles when you use the site. We have tried to keep it short and in plain language.";

export const privacySections: LegalSection[] = [
  {
    heading: "The short version",
    bullets: [
      "Most DevToolbox tools run entirely in your browser. The text, files and images you use with them stay on your device and are not sent to us.",
      "The one exception is the Website Speed Test. The URL you enter there is sent to our server so it can fetch the page.",
      "You do not need an account. The site does not set cookies and does not use analytics or advertising trackers.",
    ],
  },
  // Shown once NEXT_PUBLIC_OPERATOR_NAME and NEXT_PUBLIC_OPERATOR_COUNTRY are set.
  ...(OPERATOR_NAME && OPERATOR_COUNTRY
    ? [
        {
          heading: "Who runs this site",
          paragraphs: [
            `DevToolbox is run by ${OPERATOR_NAME}, based in ${OPERATOR_COUNTRY}.`,
          ],
          ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
        },
      ]
    : []),
  {
    heading: "Tools that run in your browser",
    paragraphs: [
      "All tools except the Website Speed Test work on your own device. They process what you type, paste or open using code that your browser downloads from this site. Nothing you enter is uploaded.",
      "Because this data stays on your device, we cannot see it, recover it or delete it for you. Reloading or closing the page clears it.",
      "The HTML/JS/CSS Playground runs your code inside a sandboxed frame in your browser. If your code loads something from another website, such as a script or an image, your browser contacts that website directly.",
    ],
  },
  {
    heading: "Website Speed Test",
    paragraphs: [
      "When you use the Website Speed Test, your browser sends the URL you enter to our server. Our server then requests that page from the website's own server, measures how long each step takes and sends the results back to you. The website you test sees a request coming from our server, not from your device.",
      "We do not save the URLs you test or the results ourselves, but the URL may appear in our hosting provider's logs. To prevent abuse, our server keeps your IP address in memory, together with the times of your recent tests, so it can limit each visitor to 10 tests per minute. This is not written to a database or a file.",
      "Please don't test URLs that contain passwords, private tokens or personal information.",
    ],
  },
  {
    heading: "Server logs",
    paragraphs: [
      "Like most websites, DevToolbox is delivered by a hosting provider. Its servers may automatically record technical information about each request, such as your IP address, the page requested, the date and time, and your browser type. For the Website Speed Test, the requested address includes the URL you entered.",
      "We do not use this information for advertising or to build profiles of visitors. How long the hosting provider keeps its logs is decided by that provider.",
    ],
  },
  {
    heading: "Cookies and tracking",
    paragraphs: [
      "DevToolbox does not set cookies, does not store information in your browser to follow you between visits, and does not use analytics or advertising services. If this changes, we will update this page first.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "The site links to other websites, such as our GitHub page. Those websites have their own privacy practices, and this policy does not cover them.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The date at the top of this page shows when it last changed.",
    ],
  },
  {
    heading: "Questions",
    paragraphs: ["If you have a question about this policy, please get in touch."],
    ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
    link: { href: "/contact", label: "Go to the Contact page" },
  },
];
