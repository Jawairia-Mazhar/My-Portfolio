import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Copy, Check, ArrowUpRight } from 'lucide-react';
import gmailIcon from '../assets/gmail.png';
import linkedinIcon from '../assets/linkedin.png';
import githubIcon from '../assets/githubicon.png';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = 'Jawairiamazhar21@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Opens default mail client with pre-filled subject and body
    const mailtoUrl = `mailto:${email}?subject=Portfolio Contact from ${encodeURIComponent(
      formData.name
    )}&body=${encodeURIComponent(formData.message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(
      formData.email
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-16 md:py-28 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto scroll-mt-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 md:mb-16"
      >
        <span className="text-xs md:text-sm font-semibold text-sky-600 uppercase tracking-widest block mb-2">
          Get In Touch
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Let's Work <span className="text-sky-600">Together</span>
        </h1>
        <p className="text-gray-600 text-sm md:text-base mt-3 max-w-md mx-auto">
          Have a project in mind or want to collaborate? Feel free to drop a message or reach out on social platforms.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Column: Interactive Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xl shadow-slate-100/80"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Mail className="text-sky-600" size={22} /> Send a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Message
              </label>
              <textarea
                rows="4"
                required
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <span>Send Message</span>
              <Send size={16} />
            </button>
          </form>
        </motion.div>

        {/* Right Column: Direct Contact & Social Cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {/* Email Quick Copy Card
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider block mb-1">
              Direct Email
            </span>
            <p className="text-sm font-medium text-slate-300 mb-4 break-all">{email}</p>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-sky-400 border border-slate-700 transition-colors"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div> */}

          {/* Social Links Cards */}
          <div className="space-y-3">
            {/* Gmail */}
            <a
              href={`mailto:${email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5">
                <img src={gmailIcon} alt="Gmail" className="w-9 h-9 object-contain" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                    Gmail
                  </h3>
                  <span className="text-xs text-gray-500">Send an email directly</span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-gray-400 group-hover:text-red-600 transition-colors" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/jawairiamazhar21/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5">
                <img src={linkedinIcon} alt="LinkedIn" className="w-9 h-9 object-contain" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    LinkedIn
                  </h3>
                  <span className="text-xs text-gray-500">Connect professionally</span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-gray-400 group-hover:text-blue-600 transition-colors" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Jawairia-Mazhar"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5">
                <img src={githubIcon} alt="GitHub" className="w-9 h-9 object-contain" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-slate-800 transition-colors">
                    GitHub
                  </h3>
                  <span className="text-xs text-gray-500">Explore code repositories</span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-gray-400 group-hover:text-slate-800 transition-colors" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;