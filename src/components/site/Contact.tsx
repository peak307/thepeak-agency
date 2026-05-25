import { useRef, useState } from "react";
import { toast } from "sonner";
import { Mail, MessageCircle, Instagram } from "lucide-react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_pxhbkf6";
const EMAILJS_TEMPLATE_ID = "template_c53umo4";
const EMAILJS_PUBLIC_KEY = "ESo5rzT4NJGTqc778";

export function Contact() {
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      toast.success("Message sent! The Peak Agency will reply within one business day.");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Could not send message. Please try again or reach us on WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5 reveal">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              <span className="text-gold">06</span> &nbsp;/&nbsp; Contact
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] mb-8 text-balance">
              Let's build something<br />
              <em className="text-gold not-italic">remarkable.</em>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
              Tell The Peak Agency about your business, your goals, and your
              timeline. We read every message personally and reply within one
              business day.
            </p>

            <ul className="space-y-4">
              {[
                { Icon: Mail, label: "thepeakagency5@gmail.com", href: "mailto:thepeakagency5@gmail.com" },
                { Icon: MessageCircle, label: "WhatsApp · +234 704 069 1847", href: "https://wa.me/2347040691847" },
                { Icon: Instagram, label: "@thepeakagency", href: "https://instagram.com" },
              ].map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-4 border-b border-border hover:border-gold transition-colors"
                  >
                    <span className="w-10 h-10 rounded-full border border-border grid place-items-center group-hover:border-gold group-hover:text-gold transition-colors">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                    <span className="flex-1">{label}</span>
                    <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="lg:col-span-6 lg:col-start-7 reveal p-8 lg:p-10 rounded-3xl border border-border bg-card/40 backdrop-blur-sm space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <Field label="Company" name="company" />
            <Field label="Budget" name="budget" placeholder="$2k – $20k+" />
            <div>
              <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Project details
              </label>
              <textarea
                name="message"
                rows={5}
                required
                className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 resize-none transition-colors"
                placeholder="Tell me about what you need..."
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gold text-ink font-medium hover:shadow-gold transition-shadow duration-500 disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Inquiry"}
              <span aria-hidden>→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 transition-colors"
      />
    </div>
  );
}
