import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden border-b border-gray-200 dark:border-obsidian-900/50">
      <div className="absolute top-[30%] left-[-15%] w-[400px] h-[400px] rounded-full bg-radial-gradient dark:opacity-40 opacity-10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column - Contact Details */}
          <div className="lg:col-span-5 text-left flex flex-col items-start">
            <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              LET'S BUILD <br className="hidden md:inline" />
              SOMETHING GREAT.
            </h2>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-md font-normal leading-relaxed">
              Have a project in mind or want to explore digital capabilities? Drop us a line. We reply within 24 hours.
            </p>

            {/* List */}
            <div className="flex flex-col gap-6 w-full">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-mint/10 border border-mint/20 flex items-center justify-center text-mint">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Email</h4>
                  <a href="mailto:hello@botagency.com" className="text-sm font-bold text-gray-900 dark:text-white hover:text-mint transition-colors">
                    hello@botagency.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-mint/10 border border-mint/20 flex items-center justify-center text-mint">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Phone</h4>
                  <a href="tel:+1234567890" className="text-sm font-bold text-gray-900 dark:text-white hover:text-mint transition-colors">
                    +1 234 567 890
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-mint/10 border border-mint/20 flex items-center justify-center text-mint">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Location</h4>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    123 Street Name, NY, USA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-light dark:glass-dark border border-gray-200/50 dark:border-obsidian-900 rounded-3xl p-8 md:p-10 shadow-2xl relative">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-mint/10 border border-mint/20 flex items-center justify-center text-mint mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm">
                    Thank you for reaching out. A representative will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-bold text-mint hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="px-4 py-3 rounded-xl border border-gray-200 dark:border-obsidian-900 bg-gray-50/50 dark:bg-obsidian-950/50 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mint transition-all text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="px-4 py-3 rounded-xl border border-gray-200 dark:border-obsidian-900 bg-gray-50/50 dark:bg-obsidian-950/50 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mint transition-all text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      required
                      rows="4"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your goals and budget details..."
                      className="px-4 py-3 rounded-xl border border-gray-200 dark:border-obsidian-900 bg-gray-50/50 dark:bg-obsidian-950/50 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mint transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 bg-mint disabled:opacity-50 text-obsidian-950 font-bold rounded-xl shadow-[0_4px_14px_rgba(0,255,127,0.3)] hover:bg-mint-400 hover:shadow-[0_6px_20px_rgba(0,255,127,0.5)] transition-all duration-300"
                  >
                    {loading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-obsidian-950 border-t-transparent animate-spin" />
                    ) : (
                      <>
                        Get Started
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
