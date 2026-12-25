"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  business: z.string().trim().min(2, "Please tell us your business name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Enter a phone number we can reach you on."),
  service: z.string().min(1, "Choose a service to get started."),
  budget: z.string().optional(),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", business: "", email: "", phone: "", service: "", budget: "", message: "" },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    setSubmitted(true);
  };

  if (submitted) {
    return <div className="form-success" role="status"><CheckCircle2 size={32} /><EyebrowSuccess /><h2>Thanks for reaching out.</h2><p>This demo form is not connected to an inbox yet. Connect an email service or backend before publishing it to receive enquiries.</p><button type="button" onClick={() => setSubmitted(false)}>Send another message <ArrowUpRight size={15} /></button></div>;
  }

  return (
    <form className="contact-form" id="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <Field label="Your name" error={errors.name?.message}><input autoComplete="name" placeholder="How should we address you?" {...register("name")} /></Field>
        <Field label="Business name" error={errors.business?.message}><input autoComplete="organization" placeholder="Your business or idea" {...register("business")} /></Field>
        <Field label="Email address" error={errors.email?.message}><input type="email" autoComplete="email" placeholder="you@company.com" {...register("email")} /></Field>
        <Field label="Phone number" error={errors.phone?.message}><input type="tel" autoComplete="tel" placeholder="+91 ..." {...register("phone")} /></Field>
        <Field label="What do you need?" error={errors.service?.message}><select {...register("service")}><option value="">Choose a service</option><option>Website development</option><option>Full-stack development</option><option>E-commerce</option><option>Digital marketing / SEO</option><option>Social media management</option><option>Business software</option><option>Branding and design</option><option>Something else</option></select></Field>
        <Field label="Approximate budget" error={errors.budget?.message}><select {...register("budget")}><option value="">Choose a range (optional)</option><option>Still exploring</option><option>Under ₹25,000</option><option>₹25,000 – ₹75,000</option><option>₹75,000 – ₹2,00,000</option><option>₹2,00,000+</option></select></Field>
        <Field label="Tell us about your project" error={errors.message?.message} full><textarea rows={5} placeholder="What would you like to make possible?" {...register("message")} /></Field>
      </div>
      <div className="form-submit-row"><p>By sending this form, you’re asking us to get in touch about your enquiry.</p><button className="button" type="submit" disabled={isSubmitting}><span>{isSubmitting ? "Sending..." : "Send your enquiry"}</span>{isSubmitting ? <LoaderCircle className="spin" size={17} /> : <ArrowUpRight size={16} />}</button></div>
    </form>
  );
}

function Field({ label, error, full = false, children }: { label: string; error?: string; full?: boolean; children: React.ReactNode }) {
  return <label className={`form-field${full ? " form-field-full" : ""}`}><span>{label}</span>{children}{error ? <small role="alert">{error}</small> : null}</label>;
}

function EyebrowSuccess() {
  return <span className="success-label">MESSAGE RECEIVED</span>;
}
