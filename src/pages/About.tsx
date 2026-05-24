import React from 'react';
import { motion } from 'motion/react';
import { Users, Globe, Award, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 leading-none">
              REDEFINING <br /> MODERN <span className="text-emerald-600">FASHION</span>
            </h1>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Founded in 2024, Zizi was born out of a desire to create high-quality, sustainable fashion that doesn't compromise on style. We believe that what you wear is an extension of who you are.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="text-3xl font-bold text-zinc-900">10k+</h4>
                <p className="text-sm text-zinc-500">Happy Customers</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-zinc-900">500+</h4>
                <p className="text-sm text-zinc-500">Unique Designs</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1534126416832-a88fdf2911c2?auto=format&fit=crop&w=1000&q=80"
                alt="About Us"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl hidden md:block">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                  <Sparkles size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Quality First</p>
                  <p className="font-bold text-zinc-900">Premium Materials</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-zinc-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Our Core Values</h2>
            <p className="text-zinc-500">The principles that guide everything we do at Zizi.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: 'Sustainability', desc: 'We use eco-friendly materials and ethical manufacturing processes.' },
              { icon: Users, title: 'Inclusivity', desc: 'Fashion for everyone, regardless of size, gender, or background.' },
              { icon: Award, title: 'Excellence', desc: 'Meticulous attention to detail in every stitch and seam.' }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-4">{value.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
