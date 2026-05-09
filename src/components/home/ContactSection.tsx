import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendContactMessage } from "@/lib/contact-api";

const links = [
  { icon: Mail, label: "Email", value: "innocent10gomwa@email.com", href: "mailto:innocent10gomwa@email.com" },
  { icon: Github, label: "GitHub", value: "github.com/innocent10gomwa", href: "https://github.com/innocent10gomwa" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/innocent10gomwa", href: "https://linkedin.com/in/innocent10gomwa" },
  { icon: Phone, label: "WhatsApp", value: "+265 883 360 844", href: "https://wa.me/265883360844" },
];

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await sendContactMessage(form);
      setSent(true);
      setForm({ ...initialForm });
    } catch (sendError: unknown) {
      setError(
        typeof sendError === "object" && sendError !== null && "message" in sendError
          ? (sendError as { message: string }).message
          : "Unable to send message. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-24 px-6 bg-muted/30" id="contact">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">Reach Out</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3">Let's Work Together</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Open to graduate roles, internships, and project collaborations. I respond within 24–48 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 items-start">

          {/* Left — links (2 cols wide) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 space-y-4"
          >
            <h3 className="font-semibold mb-6">Contact Details</h3>
            {links.map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div className="mt-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-green-700 dark:text-green-400">Available for opportunities</span>
              </div>
              <p className="text-xs text-muted-foreground">Graduating mid-2026 · Open to full-time & internship roles</p>
            </div>
          </motion.div>

          {/* Right — form (3 cols wide) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-3"
          >
            <div className="bg-card border border-border rounded-3xl p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center gap-4 text-center py-12">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-playfair text-2xl font-semibold">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Thank you for reaching out. I'll get back to you within 24–48 hours.
                  </p>
                  <Button variant="outline" onClick={() => setSent(false)} className="rounded-full mt-2">
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cf-name" className="text-sm mb-2 block font-medium">Full Name <span className="text-accent">*</span></Label>
                      <Input
                        id="cf-name"
                        name="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleInputChange}
                        required
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cf-email" className="text-sm mb-2 block font-medium">Email <span className="text-accent">*</span></Label>
                      <Input
                        id="cf-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={handleInputChange}
                        required
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="cf-subject" className="text-sm mb-2 block font-medium">Subject</Label>
                    <Input
                      id="cf-subject"
                      name="subject"
                      placeholder="e.g. Graduate role opportunity"
                      value={form.subject}
                      onChange={handleInputChange}
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cf-message" className="text-sm mb-2 block font-medium">Message <span className="text-accent">*</span></Label>
                    <Textarea
                      id="cf-message"
                      name="message"
                      placeholder="Tell me about the opportunity or what you'd like to discuss..."
                      rows={5}
                      value={form.message}
                      onChange={handleInputChange}
                      required
                      className="rounded-xl resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={loading}
                    size="lg"
                    className="w-full rounded-full gap-2 bg-primary hover:bg-primary/90"
                  >
                    {loading ? (
                      <>
                        Sending...
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}