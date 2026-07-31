import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0a0a0f] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7c6af7]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#7c6af7]/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-divider">
            <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Get In Touch
            </h2>
          </div>

          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-xs font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              Available for new opportunities
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Let's talk about your next project
            </h3>

            <p className="text-[#94a3b8] text-base max-w-2xl leading-relaxed">
              I'm currently open to full-time roles, software development opportunities, and freelance projects. Feel free to reach out directly via email or social media!
            </p>
          </div>

          {/* Grid of Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {/* Email Card */}
            <a
              href="mailto:sakshidhope10@gmail.com"
              className="group p-6 bg-[#12121d] border border-[#1e1b2e] rounded-2xl hover:border-[#7c6af7]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7c6af7]/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-[#7c6af7]/10 flex items-center justify-center text-[#7c6af7] group-hover:bg-[#7c6af7] group-hover:text-white transition-all mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div>
                <p className="text-xs text-[#64748b] font-mono mb-1 uppercase tracking-wider">Email Me</p>
                <p className="text-base font-bold text-white group-hover:text-[#a998ff] transition-colors truncate">sakshidhope10@gmail.com</p>
              </div>
            </a>


            {/* Location Card */}
            <div className="p-6 bg-[#12121d] border border-[#1e1b2e] rounded-2xl flex flex-col justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#7c6af7]/10 flex items-center justify-center text-[#7c6af7] mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <p className="text-xs text-[#64748b] font-mono mb-1 uppercase tracking-wider">Location</p>
                <p className="text-base font-bold text-white">Pune, Maharashtra, India</p>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href="https://github.com/Sakshi-Dhope"
              target="_blank"
              rel="noreferrer"
              className="group p-6 bg-[#12121d] border border-[#1e1b2e] rounded-2xl hover:border-[#7c6af7]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7c6af7]/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-[#7c6af7]/10 flex items-center justify-center text-[#7c6af7] group-hover:bg-[#7c6af7] group-hover:text-white transition-all mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              <div>
                <p className="text-xs text-[#64748b] font-mono mb-1 uppercase tracking-wider">GitHub Profile</p>
                <p className="text-base font-bold text-white group-hover:text-[#a998ff] transition-colors">github.com/Sakshi-Dhope ↗</p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/sakshidhope"
              target="_blank"
              rel="noreferrer"
              className="group p-6 bg-[#12121d] border border-[#1e1b2e] rounded-2xl hover:border-[#7c6af7]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7c6af7]/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-[#7c6af7]/10 flex items-center justify-center text-[#7c6af7] group-hover:bg-[#7c6af7] group-hover:text-white transition-all mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div>
                <p className="text-xs text-[#64748b] font-mono mb-1 uppercase tracking-wider">LinkedIn Profile</p>
                <p className="text-base font-bold text-white group-hover:text-[#a998ff] transition-colors">linkedin.com/in/sakshidhope ↗</p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-[#1e1b2e] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#64748b] text-xs">
          <p>© {new Date().getFullYear()} Sakshi Dhope · All rights reserved.</p>
          <p className="flex items-center gap-1">
            Designed & Built with <span className="text-[#7c6af7]">❤️</span> in React & Tailwind
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
