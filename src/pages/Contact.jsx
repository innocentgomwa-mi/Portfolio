import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendContactMessage } from "@/lib/contact-api";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" },
});

/** @typedef {{ name: string; email: string; subject: string; message: string }} ContactForm */

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /** @param {import("react").FormEvent<HTMLFormElement>} e */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await sendContactMessage(form);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (sendError) {
      setError(sendError?.message || "Unable to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  /** @param {import("react").ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e */
  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <motion.div {...fadeUp(0)} className="mb-14">
        <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">Get In Touch</span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Contact</h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Open to opportunities, collaborations, and conversations. Don't hesitate to reach out.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Left — contact info */}
        <motion.div {...fadeUp(0.1)} className="space-y-6">
          <h2 className="font-semibold text-xl mb-2">Let's connect</h2>
          {[
            { icon: Mail, label: "Email", value: "innocent10gomwa@gmail.com", href: "mailto:innocent10gomwa@gmail.com" },
            { icon: Github, label: "GitHub", value: "github.com/innocent10gomwa", href: "https://github.com/innocent10gomwa" },
            { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/innocent10gomwa", href: "https://linkedin.com/in/innocent10gomwa" },
            { icon: Phone, label: "WhatsApp", value: "+265 883 360 844", href: "https://wa.me/265883360844" },
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium group-hover:text-primary transition-colors">{item.value}</p>
              </div>
            </a>
          ))}
        </motion.div>

        {/* Right — form */}
        <motion.div {...fadeUp(0.2)}>
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold">Message Sent!</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Thank you for reaching out. I'll get back to you within 24–48 hours.
              </p>
              <Button variant="outline" onClick={() => setSent(false)} className="rounded-full mt-2">
                Send another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <Label htmlFor="name" className="text-sm mb-2 block">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                  className="rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm mb-2 block">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={handleInputChange}
                  required
                  className="rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="subject" className="text-sm mb-2 block">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Project or opportunity"
                  value={form.subject}
                  onChange={handleInputChange}
                  className="rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-sm mb-2 block">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="What's on your mind?"
                  rows={6}
                  value={form.message}
                  onChange={handleInputChange}
                  required
                  className="rounded-xl resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full rounded-full gap-2 bg-primary hover:bg-primary/90"
                size="lg"
              >
                {loading ? (
                  <>Sending... <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /></>
                ) : (
                  <><Send className="w-4 h-4" /> Send Message</>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}