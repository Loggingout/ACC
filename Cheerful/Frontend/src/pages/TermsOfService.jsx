import PolicyLayout from "../components/policy/PolicyLayout";

const SECTIONS = [
  {
    heading: "Acceptance of Terms",
    paragraphs: ["By using the A Cheerful Cup website, you agree to these Terms of Service. If you do not agree, please do not use the site."],
  },
  {
    heading: "Accounts",
    paragraphs: ["You are responsible for keeping your password private and for activity under your account. Admin accounts are reserved for authorized staff."],
  },
  {
    heading: "Orders, Pricing, and Payment",
    items: [
      "Orders are for pickup at 3801 E Florida Ave, Denver, CO 80210, during business hours: 7:30am to 2:00pm, Monday through Friday. We are closed on holidays and weekends.",
      "Menu items and prices are subject to availability and may change without notice.",
      "Sales tax of 8.5% is applied at checkout.",
      "Orders paid through the Square link include a $1.65 online order fee.",
      "Orders paid in store are paid at pickup. We may cancel an order if an item is unavailable and will contact you using the details you provided.",
    ],
  },
  {
    heading: "Catering Requests",
    paragraphs: ["Submitting a catering request does not guarantee a booking. We confirm or decline each request by email, and declined requests include a reason. Please read the catering requirements carefully before selecting a package. Add-ons are subject to availability."],
  },
  {
    heading: "Reviews and Feedback",
    paragraphs: ["Our reviews are displayed from Google. Reviews you post on Google are subject to Google's terms and content policies, and they must be honest and must not contain offensive, false, or unlawful content."],
  },
  {
    heading: "Acceptable Use",
    items: [
      "Do not attempt to disrupt, damage, or gain unauthorized access to the website.",
      "Do not submit false information or misuse our forms.",
      "Do not copy or reuse website content without permission.",
    ],
  },
  {
    heading: "Limitation of Liability",
    paragraphs: ["The website is provided as is. To the fullest extent permitted by law, A Cheerful Cup is not liable for losses arising from its use."],
  },
  {
    heading: "Changes to These Terms",
    paragraphs: ["We may update these terms at any time. Continued use of the website after changes means you accept the updated terms."],
  },
  {
    heading: "Contact Us",
    paragraphs: ["Questions about these terms can be sent to Acheerfulcup@gmail.com or made by phone at (720) 468-9468."],
  },
];

export default function TermsOfService() {
  return <PolicyLayout title="Terms of Service" lastUpdated="December 8, 2026" sections={SECTIONS} />;
}
