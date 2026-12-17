import { Contact } from "../../components/InfoPages";

export const metadata = { title: "Contact us" };

export default function ContactPage({ searchParams }) {
  const subject = searchParams?.subject;
  return <Contact initialSubject={typeof subject === "string" ? subject : "General"} />;
}
