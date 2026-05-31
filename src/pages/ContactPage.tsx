import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Send } from 'lucide-react';
import { submitContactForm } from '../api/diet';
import { GYM_INFO } from '../data/seed';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContactForm(form);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Get in <span className="gradient-text">Touch</span>
        </h1>
        <p className="mt-2 text-muted">We&apos;d love to hear from you. Visit us or send a message.</p>
      </motion.div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card hover={false}>
          <h2 className="mb-6 font-display text-xl font-bold">Send a Message</h2>
          {sent ? (
            <div className="rounded-xl bg-primary/10 p-6 text-center">
              <p className="font-semibold text-primary">Message sent successfully!</p>
              <p className="mt-1 text-sm text-muted">We&apos;ll get back to you within 24 hours.</p>
              <Button className="mt-4" variant="outline" onClick={() => setSent(false)}>
                Send Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <Input
                label="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-muted">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  required
                  className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-white placeholder:text-muted/60 focus:border-primary focus:outline-none"
                  placeholder="How can we help?"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                <Send size={16} /> {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
        </Card>

        <div className="space-y-6">
          <Card hover={false}>
            <h2 className="mb-4 font-display text-xl font-bold">Gym Information</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="mt-0.5 shrink-0 text-primary" size={20} />
                {GYM_INFO.address}
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Phone className="text-primary" size={20} />
                {GYM_INFO.phone}
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Mail className="text-primary" size={20} />
                {GYM_INFO.email}
              </li>
              <li className="flex items-start gap-3 text-muted">
                <Clock className="mt-0.5 shrink-0 text-primary" size={20} />
                <div>
                  <p>Mon–Fri: {GYM_INFO.hours.weekdays}</p>
                  <p>Sat–Sun: {GYM_INFO.hours.weekends}</p>
                </div>
              </li>
            </ul>
          </Card>

          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="FitLife Gym Location"
              src={GYM_INFO.mapEmbed}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
