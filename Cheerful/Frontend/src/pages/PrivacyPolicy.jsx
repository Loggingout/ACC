import PolicyLayout from "../components/policy/PolicyLayout";

const SECTIONS = [
  {
    heading: "Overview",
    paragraphs: ["A Cheerful Cup respects your privacy. This policy explains how we use personal information when you visit our website, create an account, place an order, or submit a catering request."],
  },
  {
    heading: "How We Use Your Information",
    items: [
      "Preparing and fulfilling orders for pickup at our Denver location.",
      "Sending order and catering emails, including confirmations and decline notices.",
      "Managing your account and sign-in session.",
      "Displaying Google reviews of our business on the website.",
      "Understanding site traffic so we can improve the menu and website.",
    ],
  },
  {
    heading: "Third-Party Services",
    paragraphs: ["We use a small number of outside services to run the site. Square processes online payments when you choose to pay through a Square link. Jotform loads the Google Reviews widget on the reviews page. An email delivery provider sends our order and catering emails. These services receive only the information needed for their function. We do not sell your personal information."],
  },
  {
    heading: "Analytics and Tracking",
    paragraphs: ["Our site records anonymous visit data using randomly generated IDs stored in your browser. Tracking is turned off if your browser sends the Do Not Track signal."],
  },
  {
    heading: "Email Communication",
    paragraphs: ["We email you about orders and catering requests you submit. These messages are part of the service, so they cannot be turned off while the request is active."],
  },
  {
    heading: "Security",
    paragraphs: ["Passwords are hashed, sign-in uses a signed token, and admin pages are limited to authorized staff. No method of transmission or storage is completely secure, so we cannot guarantee absolute security."],
  },
  {
    heading: "Changes to This Policy",
    paragraphs: ["We may update this policy from time to time. The date at the top of this page shows when it was last changed."],
  },
  {
    heading: "Contact Us",
    paragraphs: ["For privacy questions, email Acheerfulcup@gmail.com or call (720) 468-9468. Our address is 3801 E Florida Ave, Denver, CO 80210."],
  },
];

export default function PrivacyPolicy() {
  return <PolicyLayout title="Privacy Policy" lastUpdated="December 8, 2026" sections={SECTIONS} />;
}
