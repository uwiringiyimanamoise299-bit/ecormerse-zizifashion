import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you'd send the data to a server
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div>
            <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm">Get in Touch</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-zinc-900 mt-4 mb-6 leading-none">
              WE'D LOVE TO <br /> <span className="text-emerald-600">HEAR</span> FROM YOU
            </h1>
            <p className="text-lg text-zinc-600 leading-relaxed max-w-md">
              Have a question about our products, shipping, or just want to say hello? Our team is here to help.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-zinc-100 text-zinc-900 rounded-2xl">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Email Us</h4>
                <p className="text-zinc-500">hello@zizi.rw</p>
                <p className="text-zinc-500">support@zizi.rw</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-zinc-100 text-zinc-900 rounded-2xl">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Call Us</h4>
                <p className="text-zinc-500">+250 788 000 000</p>
                <p className="text-zinc-500">Mon-Fri: 9am - 6pm</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-zinc-100 text-zinc-900 rounded-2xl">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-zinc-900">Visit Us</h4>
                <p className="text-zinc-500">123 Fashion Ave, Kigali, Rwanda</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-zinc-50 p-8 md:p-12 rounded-[2.5rem] border border-zinc-100">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">Message Sent!</h3>
              <p className="text-zinc-500 max-w-xs">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-emerald-600 font-bold hover:underline"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Subject</label>
                <input
                  required
                  type="text"
                  placeholder="How can we help?"
                  className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Message</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Your message here..."
                  className="w-full bg-white border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-3 hover:bg-emerald-600 transition-all shadow-lg group"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
