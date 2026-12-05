import { contactDetails } from "@/data/site";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

function Email({ email }) {
  const [mailbox, domain] = email.split("@");
  return <a className="flex min-h-11 items-center gap-3 underline-offset-4 hover:underline" href={`mailto:${email}`}><Mail size={18} className="shrink-0" aria-hidden="true" /><span><span className="whitespace-nowrap">{mailbox}</span><wbr /><span className="whitespace-nowrap">@{domain}</span></span></a>;
}

export default function ContactDetails({ showAddress = true }) {
  return (
    <div className="grid gap-1 text-sm leading-6">
      {contactDetails.phones.map((phone) => <a key={phone.href} className="flex min-h-11 items-center gap-3 underline-offset-4 hover:underline" href={`tel:${phone.href}`}><Phone size={18} className="shrink-0" aria-hidden="true" /><span>{phone.display} <span className="opacity-70">· {phone.note}</span></span></a>)}
      <a className="flex min-h-11 items-center gap-3 underline-offset-4 hover:underline" href={`https://wa.me/${contactDetails.whatsapp}`}><MessageCircle size={18} className="shrink-0" aria-hidden="true" />WhatsApp</a>
      {contactDetails.emails.map((email) => <Email key={email} email={email} />)}
      {showAddress ? <address className="mt-2 flex gap-3 not-italic"><MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" /><span>{contactDetails.addressLines.map((line) => <span key={line} className="block">{line}</span>)}<span className="block opacity-70">{contactDetails.postBox}</span></span></address> : null}
    </div>
  );
}
