import { Section } from "./Section";
import { Mail, Linkedin, MapPin, Send, Copy, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";


const EMAIL = "hello@vivekvishal.com";
const LINKEDIN = "https://www.linkedin.com/in/vivek-vishal-47867b203";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };


  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const topic = String(data.get("topic") ?? "A general conversation");
    const subject = encodeURIComponent(`${topic} — website enquiry from ${name}`);
    const body = encodeURIComponent(`Topic: ${topic}\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in touch."
      intro="Email is the most reliable way to reach me."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <div className="card-elevated card-elevated-hover flex items-center gap-4 p-5">
            <a
              href={`mailto:${EMAIL}`}
              className="flex min-w-0 flex-1 items-center gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)] focus-visible:ring-offset-4 focus-visible:ring-offset-[color:var(--card)]"
              aria-label={`Email ${EMAIL}`}
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[color:var(--royal)]/12 text-[color:var(--royal)]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
                <p className="truncate text-sm font-medium">{EMAIL}</p>
              </div>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-[color:var(--royal)]/50 hover:text-[color:var(--royal)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--royal)]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>

          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="card-elevated card-elevated-hover flex items-center gap-4 p-5"
          >
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[color:var(--royal)]/12 text-[color:var(--royal)]">
              <Linkedin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">LinkedIn</p>
              <p className="text-sm font-medium">/in/vivekvishal</p>
            </div>
          </a>
          <div className="card-elevated flex items-center gap-4 p-5">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[color:var(--royal)]/12 text-[color:var(--royal)]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Location</p>
              <p className="text-sm font-medium">India</p>
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="card-elevated p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Name</span>
              <input
                required
                name="name"
                autoComplete="name"
                className="rounded-lg border border-border bg-[color:var(--surface)] px-3.5 py-2.5 text-sm outline-none transition focus:border-[color:var(--royal)] focus:ring-2 focus:ring-[color:var(--royal)]/25"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Email</span>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className="rounded-lg border border-border bg-[color:var(--surface)] px-3.5 py-2.5 text-sm outline-none transition focus:border-[color:var(--royal)] focus:ring-2 focus:ring-[color:var(--royal)]/25"
              />
            </label>
          </div>
          <label className="mt-4 flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">What would you like to discuss?</span>
            <select
              name="topic"
              defaultValue="A general conversation"
              className="rounded-lg border border-border bg-[color:var(--surface)] px-3.5 py-2.5 text-sm outline-none transition focus:border-[color:var(--royal)] focus:ring-2 focus:ring-[color:var(--royal)]/25"
            >
              <option>A general conversation</option>
              <option>Markets and mutual funds</option>
              <option>Professional introduction</option>
              <option>Projects and collaboration</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="mt-4 flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Message</span>
            <textarea
              required
              name="message"
              rows={5}
              className="resize-none rounded-lg border border-border bg-[color:var(--surface)] px-3.5 py-2.5 text-sm outline-none transition focus:border-[color:var(--royal)] focus:ring-2 focus:ring-[color:var(--royal)]/25"
            />
          </label>
          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {sent ? "Your email app should open with the message ready to send. If it doesn’t, email hello@vivekvishal.com directly." : "I usually reply within two business days."}
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--royal)] px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
