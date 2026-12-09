import PolicyLayout from "../components/policy/PolicyLayout";

const SECTIONS = [
  {
    heading: "Accounts",
    paragraphs: ["If you create an account, we store your name, email address, and optional phone number and profile photo. Your password is stored only as a salted bcrypt hash, never in plain text."],
  },
  {
    heading: "Orders",
    paragraphs: ["Each order stores the name, phone number, and optional email you enter at checkout, the items and quantities ordered, the totals, and the payment method you chose (pay in store or Square link), along with the order status."],
  },
  {
    heading: "Catering Requests",
    paragraphs: ["Catering requests store the business name and email, contact name and phone number, event location, date, time, hours needed, selected package, and a description of the event."],
  },
  {
    heading: "Reviews",
    paragraphs: ["Reviews are displayed from Google through a third-party widget. We do not store reviews you post on Google. Google's privacy policy governs the information you share with Google."],
  },
  {
    heading: "Website Activity",
    paragraphs: ["We record page visits, approximate time spent on a page, and randomly generated visitor and session IDs for site analytics. We do not collect activity from signed-in admin users, and we skip tracking when your browser sends the Do Not Track signal."],
  },
  {
    heading: "Data Stored on Your Device",
    paragraphs: ["Your cart and sign-in session are saved in your browser's local storage so they persist between visits. You can remove them by clearing site data in your browser settings."],
  },
  {
    heading: "Retention and Deletion",
    paragraphs: ["Order and catering records are kept for business and tax record-keeping. To request deletion of your account or personal details, email Acheerfulcup@gmail.com and we will remove what we are not required to keep."],
  },
];

export default function DataPolicy() {
  return <PolicyLayout title="Data Policy" lastUpdated="December 8, 2026" sections={SECTIONS} />;
}
