"use client";

import Button from "@/components/ui/Button";
import Cross from "@/components/ui/Cross";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/data/site";

const subjects = ["Residential", "Mixed-use", "Commercial", "Other"];

const label = "block text-label font-semibold text-stone uppercase";
const field =
  "mt-[11px] block w-full appearance-none border-b border-ink/10 bg-transparent pb-3 text-body text-ink/80 transition-colors placeholder:text-ink/80 focus:border-ink focus-visible:outline-none";

// No backend: opens mail app
function send(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = ["name", "email", "phone", "message"]
    .map((key) => `${key}: ${data.get(key)}`)
    .join("\n");
  const query = new URLSearchParams({
    subject: `Project enquiry — ${data.get("subject")}`,
    body,
  });
  window.location.href = `mailto:${contact.email}?${query.toString().replaceAll("+", "%20")}`;
}

export default function ContactForm() {
  return (
    <section
      id="contact-form"
      aria-labelledby="form-title"
      className="mx-auto grid max-w-[1440px] gap-12 px-5 pt-[140px] lg:grid-cols-[540fr_840fr] lg:gap-0 lg:px-[30px]"
    >
      <div>
        <Eyebrow>Contact form</Eyebrow>
        <Reveal
          as="h2"
          id="form-title"
          className="mt-[22px] text-title text-ink/80"
        >
          Send a Message
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <form
          onSubmit={send}
          className="grid gap-x-10 gap-y-[50px] sm:grid-cols-2"
        >
          <label>
            <span className={label}>Name</span>
            <input
              name="name"
              autoComplete="name"
              required
              placeholder="Your Name*"
              className={field}
            />
          </label>
          <label>
            <span className={label}>Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="your@companyname.com"
              className={field}
            />
          </label>
          <label>
            <span className={label}>Phone</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="Your Number*"
              className={field}
            />
          </label>
          <label className="relative">
            <span className={label}>Subject</span>
            <select name="subject" className={`${field} cursor-pointer`}>
              {subjects.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
            <Cross className="pointer-events-none absolute right-[5px] bottom-[18px] text-mark" />
          </label>
          <label className="sm:col-span-2">
            <span className={label}>Message</span>
            <textarea
              name="message"
              rows={1}
              placeholder="Type your message here..."
              className={`${field} field-sizing-content resize-none not-supports-[field-sizing:content]:h-[90px]`}
            />
          </label>
          <Button className="justify-self-start">Send Message</Button>
        </form>
      </Reveal>
    </section>
  );
}
