import React, { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { Icon } from "./Icons.jsx";
import { profile } from "../data.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email";
    if (form.message.trim().length < 10) er.message = "Message should be at least 10 characters";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  // Opens the visitor's mail client with the message pre-filled.
  // To use a real backend instead, swap this for a fetch() to Formspree / EmailJS / your API.
  const onSubmit = (e) => {
    e.preventDefault();
    if (form.company) return; // honeypot: bots fill this hidden field
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: "", email: "", message: "", company: "" });
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Let's build something" subtitle="Hiring, collaborating or just curious? My inbox is open." />

        <div className="contact-grid">
          <Reveal direction="left" className="contact-info">
            <a className="contact-item" href={`mailto:${profile.email}`}>
              <span className="highlight-icon"><Icon.mail /></span>
              <div><h4>Email</h4><p>{profile.email}</p></div>
            </a>
            <a className="contact-item" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <span className="highlight-icon"><Icon.phone /></span>
              <div><h4>Phone</h4><p>{profile.phone}</p></div>
            </a>
            <div className="contact-item">
              <span className="highlight-icon"><Icon.pin /></span>
              <div><h4>Location</h4><p>{profile.location}</p></div>
            </div>
            <div className="contact-socials">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="social"><Icon.github /></a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social"><Icon.linkedin /></a>
            </div>
          </Reveal>

          <Reveal direction="right">
            <form className="card form" onSubmit={onSubmit} noValidate>
              <label>
                <span>Name</span>
                <input name="name" value={form.name} onChange={onChange} placeholder="Jane Doe" autoComplete="name" aria-invalid={!!errors.name} />
                {errors.name && <em className="err">{errors.name}</em>}
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" value={form.email} onChange={onChange} placeholder="jane@example.com" autoComplete="email" aria-invalid={!!errors.email} />
                {errors.email && <em className="err">{errors.email}</em>}
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" value={form.message} onChange={onChange} placeholder="Tell me about your project or role…" aria-invalid={!!errors.message} />
                {errors.message && <em className="err">{errors.message}</em>}
              </label>
              {/* honeypot */}
              <label className="hp" aria-hidden="true">
                <span>Company</span>
                <input name="company" value={form.company} onChange={onChange} tabIndex={-1} autoComplete="off" />
              </label>
              <button type="submit" className="btn btn-primary btn-block">
                {sent ? <><Icon.check /> Opening your mail app…</> : <><Icon.send /> Send message</>}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
