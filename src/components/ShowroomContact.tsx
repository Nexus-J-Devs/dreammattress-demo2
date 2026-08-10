import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Calendar, CheckCircle2, Send, Sparkles } from 'lucide-react';

export const ShowroomContact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'showroom-visit',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-stone-100 py-16 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
            Sleep Concierge & Flagship Showroom
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            We're Here to Help You Sleep Better
          </h2>
          <p className="text-xs text-stone-500 font-light">
            Have questions about firmness levels, custom frame sizing, or white-glove setup? Get in touch with our team of sleep experts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-stone-900 text-stone-100 p-8 rounded-2xl space-y-6 shadow-xl">
            <h3 className="text-xl font-serif font-bold text-white border-b border-stone-800 pb-3">
              Direct Contact & Showroom
            </h3>

            <div className="space-y-5 text-xs">
              
              {/* Phone */}
              <a
                href="tel:+15550129943"
                className="flex items-start space-x-3.5 p-3 rounded-xl bg-stone-800/80 hover:bg-stone-800 transition-colors border border-stone-700/80 group"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center font-bold shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase tracking-wider font-semibold">Call or Text Support</span>
                  <span className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                    +1 (555) 012-9943
                  </span>
                  <span className="text-[10px] text-stone-400 block mt-0.5">Mon–Sat 9am–8pm EST</span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@dreamhaven.example"
                className="flex items-start space-x-3.5 p-3 rounded-xl bg-stone-800/80 hover:bg-stone-800 transition-colors border border-stone-700/80 group"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center font-bold shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase tracking-wider font-semibold">Email Inquiry</span>
                  <span className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                    hello@dreamhaven.example
                  </span>
                  <span className="text-[10px] text-stone-400 block mt-0.5">Average response under 2 hours</span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-stone-800/80 border border-stone-700/80">
                <div className="w-9 h-9 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center font-bold shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase tracking-wider font-semibold">Flagship Showroom</span>
                  <span className="text-sm font-bold text-white block">480 Haven Avenue, Suite 100</span>
                  <span className="text-[10px] text-stone-400 block mt-0.5">San Francisco, CA 94107</span>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-stone-800/80 border border-stone-700/80">
                <div className="w-9 h-9 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center font-bold shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase tracking-wider font-semibold">Showroom Hours</span>
                  <span className="text-xs text-stone-200 block font-medium">Monday – Saturday: 10:00 AM – 8:00 PM</span>
                  <span className="text-xs text-stone-200 block font-medium">Sunday: 11:00 AM – 6:00 PM</span>
                </div>
              </div>

            </div>
          </div>

          {/* Appointment / Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-900">
                Book a Private Showroom Trial or Send a Message
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Schedule a 30-minute private trial room session or speak directly with our senior sleep ergonomic consultant.
              </p>
            </div>

            {submitted ? (
              <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-amber-600 mx-auto" />
                <h4 className="font-serif font-bold text-stone-900 text-base">Message & Session Request Received!</h4>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Thank you, {form.name}. One of our sleep concierges will reach out to you via <strong className="text-stone-900">{form.email}</strong> within 1 hour.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-stone-900 text-amber-300 font-bold px-4 py-2 rounded-xl text-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Robert Chen"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. robert@example.com"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Inquiry Purpose</label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-amber-400 outline-none font-medium text-stone-800"
                    >
                      <option value="showroom-visit">Book Private Showroom Trial</option>
                      <option value="firmness-advice">Ask Sleep Expert for Recommendation</option>
                      <option value="warranty-trial">100-Night Trial / Warranty Questions</option>
                      <option value="custom-order">Custom Size & Adjustable Frame Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">How can we assist your sleep?</label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your sleep position, back pain, or preferred appointment day/time..."
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-amber-400 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry / Book Session</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
