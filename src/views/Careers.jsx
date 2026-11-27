'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Building2,
  Sparkles
} from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const HR_EMAIL = 'hr@entraineduhub.com';

const getMailtoUrl = (roleTitle) => {
  const subject = encodeURIComponent(`Job Application - ${roleTitle}`);
  const body = encodeURIComponent(
    `Hello Cobolt Machineries HR Team,\n\nI am writing to apply for the position of ${roleTitle} at Cobolt Machineries.\n\nPlease find my resume attached.\n\nFull Name:\nContact Phone:\nCurrent Location:\nRelevant Experience:\n\nThank you,`
  );
  return `mailto:${HR_EMAIL}?subject=${subject}&body=${body}`;
};

const TESTIMONIALS = [
  {
    quote:
      'Joining Cobolt allowed me to transition from routine design drafts to taking full ownership of custom machinery lines. The management genuinely invests in modern software and tooling.',
    author: 'Nidhin Krishnan',
    role: 'Lead Automation Engineer',
    tenure: '4 Years at Cobolt',
  },
  {
    quote:
      'The safety standards and precision culture here are exceptional. Every micrometer matters, and you are surrounded by people who take genuine pride in building robust machinery.',
    author: 'Shameer Babu',
    role: 'Senior CNC Machinist',
    tenure: '3.5 Years at Cobolt',
  },
  {
    quote:
      'From day one, the team welcomed me into client commissioning projects. You see the actual machines you worked on running on factory floors across the country.',
    author: 'Anjali Menon',
    role: 'Quality & Inspection Specialist',
    tenure: '2 Years at Cobolt',
  },
];

const FAQS = [
  {
    question: 'How do I submit my resume for job openings?',
    answer:
      'You can apply directly by clicking the "Apply via Email" button on any open role, or send your updated resume directly to hr@entraineduhub.com mentioning the target position in the subject line.',
  },
  {
    question: 'What is the work location for these positions?',
    answer:
      'The work location is our plant and corporate facility at Veemboor, Manjeri, Malappuram District, Kerala. All open positions are full-time and on-site.',
  },
  {
    question: 'Can fresh graduates apply for positions at Cobolt Machineries?',
    answer:
      'For the Senior Accountant role, 3–5 years of relevant accounting experience is required. However, we regularly welcome fresh commerce and engineering graduates for trainee positions. Email hr@entraineduhub.com with your profile to be considered for trainee roles.',
  },
  {
    question: 'What happens if there is no current opening matching my profile?',
    answer:
      'You can still submit an unsolicited application by emailing hr@entraineduhub.com with "General Careers Application" as the subject line. Our HR team retains qualified resumes in our active talent pool for future requirements.',
  },
];

export default function Careers() {
  const [expandedFaq, setExpandedFaq] = useState(null);

  return (
    <PageWrapper>
      {/* ===================== PAGE HEADER ===================== */}
      <section className="relative pt-32 pb-14 sm:pt-36 sm:pb-16 bg-[#F8FAFC] border-b border-[#E5E7EB]/60 overflow-hidden text-left">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        
      </section>

      {/* ===================== JOB OPENINGS SECTION ===================== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 text-left">

          {/* ==================== VACANCY 1: SENIOR ACCOUNTANT ==================== */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-200">
            {/* Header Area */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                 
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-display tracking-tight">
                    Senior Accountant
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed pt-1">
                    We are looking for an experienced and detail-oriented Senior Accountant to manage accounting operations, financial records, and statutory documentation.
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <a
                    href={getMailtoUrl('Senior Accountant')}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Apply via Email</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Meta Badges */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  <MapPin className="w-3.5 h-3.5 text-[#DE1D3A]" />
                  Manjeri, Veemboor, Kerala
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  3–5 Years Experience
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                  B.Com (Mandatory) / M.Com (Preferred)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  <Building2 className="w-3.5 h-3.5 text-slate-600" />
                  Full-Time | On-Site
                </span>
              </div>
            </div>

            {/* 1. Job Description */}
            <div className="p-6 sm:p-10 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Job Description
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                We are looking for an experienced and detail-oriented Senior Accountant to manage accounting operations, financial records, and documentation. The ideal candidate should have strong accounting knowledge and practical experience in financial management.
              </p>
            </div>

            {/* 2. Key Responsibilities */}
            <div className="p-6 sm:p-10 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Key Responsibilities
              </h3>
              <ul className="space-y-2.5">
                {[
                  'Manage daily accounting operations and financial transactions.',
                  'Maintain accurate financial records and prepare reports.',
                  'Handle accounts payable, receivable, and bank reconciliation.',
                  'Manage GST, taxation, and other statutory documentation.',
                  'Prepare invoices, financial statements, and reports.',
                  'Handle import and export documentation.',
                  'Coordinate with internal teams and external parties.',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Requirements */}
            <div className="p-6 sm:p-10 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Requirements
              </h3>
              <ul className="space-y-2.5">
                {[
                  '3–5 years of relevant accounting experience.',
                  'Strong knowledge of accounting principles.',
                  'Good working knowledge of MS Excel and accounting software.',
                  'Experience in import and export documentation is preferred.',
                  'Good communication and organizational skills.',
                  'Ability to work independently and manage responsibilities efficiently.',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Qualification */}
            <div className="p-6 sm:p-10 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Qualification
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 font-sans">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-slate-800">Bachelor&apos;s Degree in Commerce (B.Com)</strong> – Mandatory
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-slate-800">Master&apos;s Degree in Commerce (M.Com)</strong> – Preferred
                  </span>
                </li>
              </ul>
            </div>

            {/* Footer Action Row */}
            <div className="p-6 sm:p-8 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-slate-600 font-sans text-center sm:text-left space-y-0.5">
                <p>
                  Work Location: <strong className="text-slate-900">Manjeri, Veemboor, Kerala</strong> | Job Type: <strong className="text-slate-900">Full-time</strong>
                </p>
                <p className="text-xs text-slate-500">
                  Send your updated resume directly to: <span className="text-[#DE1D3A] font-semibold">{HR_EMAIL}</span>
                </p>
              </div>
              <a
                href={getMailtoUrl('Senior Accountant')}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <Mail className="w-4 h-4" />
                <span>Apply via Email</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>


          {/* ==================== VACANCY 2: SALES EXECUTIVE ==================== */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-200">
            {/* Header Area */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-display tracking-tight">
                   Billing &  Sales Executive
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed pt-1">
                    We’re seeking a target-driven Sales Executive to manage enquiries, follow up with leads, recommend suitable equipment, and close sales through digital channels.
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <a
                    href={getMailtoUrl('Sales Executive')}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Apply via Email</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  <Building2 className="w-3.5 h-3.5 text-slate-600" />
                  Sales &amp; Business Development
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  Full-Time | Office-Based
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  No Field Sales
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                  Male Candidates Preferred
                </span>
              </div>
            </div>

            {/* 1. Job Summary */}
            <div className="p-6 sm:p-10 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Job Summary
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                We’re seeking a target-driven Sales Executive to manage enquiries, follow up with leads, recommend suitable equipment, and close sales through digital channels. You will consult with restaurants, bakeries, catering operations, and commercial kitchen clients, preparing technical quotations and closing orders with 100% office-based operations and zero field travel.
              </p>
            </div>

            {/* 2. Key Responsibilities */}
            <div className="p-6 sm:p-10 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Key Responsibilities
              </h3>
              <ul className="space-y-2.5">
                {[
                  'Handle and follow up on customer enquiries promptly.',
                  'Understand customer needs and recommend suitable commercial kitchen equipment.',
                  'Share product information, catalogues, and quotations.',
                  'Negotiate and convert leads into confirmed sales.',
                  'Maintain lead and sales records in the CRM.',
                  'Coordinate with production, accounts, delivery, and service teams.',
                  'Achieve monthly sales targets consistently.',
                  'Maintain strong customer relationships and encourage repeat sales.',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Required Skills */}
            <div className="p-6 sm:p-10 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Required Skills
              </h3>
              <ul className="space-y-2.5">
                {[
                  'Inside sales, tele-sales, or B2B sales experience.',
                  'Strong communication, negotiation, and closing skills.',
                  'Excellent phone and WhatsApp business communication.',
                  'Basic knowledge of CRM, Excel / Google Sheets, and corporate email.',
                  'Ability to understand and explain technical products.',
                  'Strong follow-up and record-maintenance skills.',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Preferred Experience & Qualification */}
            <div className="p-6 sm:p-10 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] font-display">
                Preferred Experience &amp; Qualification
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 font-sans">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-slate-800">Experience:</strong> Prior experience in machinery, commercial kitchen equipment, hospitality equipment, or a related industry is preferred.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-slate-800">Qualification:</strong> Practical sales ability, communication skills, product understanding, and proven closing ability will be given priority over formal degrees.
                  </span>
                </li>
              </ul>
            </div>

            {/* Footer Action Row */}
            <div className="p-6 sm:p-8 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-slate-600 font-sans text-center sm:text-left space-y-0.5">
                <p>
                  Location: <strong className="text-slate-900">Manjeri / Vemboor</strong> (Office-Based, No Field Sales)
                </p>
                <p className="text-xs text-slate-500">
                  Send your updated resume directly to: <span className="text-[#DE1D3A] font-semibold">{HR_EMAIL}</span>
                </p>
              </div>
              <a
                href={getMailtoUrl('Sales Executive')}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <Mail className="w-4 h-4" />
                <span>Apply via Email</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ===================== CULTURE & EMPLOYEE TESTIMONIALS ===================== */}
      {/* <section className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[#DE1D3A] font-bold text-xs uppercase tracking-widest font-sans">
              Voices of Cobolt
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-display">
              Life on the Shop Floor
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base">
              Hear directly from our engineers and specialists about what makes Cobolt Machineries an exceptional workplace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between text-left"
              >
                <div className="space-y-4">
                  <span className="text-4xl text-[#DE1D3A] font-serif leading-none block">“</span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic font-sans">
                    {item.quote}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-200/60">
                  <h4 className="text-sm font-bold text-slate-900 font-display">
                    {item.author}
                  </h4>
                  <p className="text-xs text-[#DE1D3A] font-semibold">{item.role}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.tenure}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ===================== FAQS ===================== */}
      <section className="py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-[#DE1D3A] font-bold text-xs uppercase tracking-widest font-sans">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-display">
              Careers FAQ
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base">
              Quick answers to common questions about working at Cobolt Machineries.
            </p>
          </div>

          <div className="space-y-3 text-left">
            {FAQS.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <div
                  key={index}
                  className="bg-[#F8FAFC] rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-slate-800 hover:text-[#DE1D3A] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-[#DE1D3A]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-200/60 pt-3"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Unsolicited Inquiry Card */}
          <div className="mt-12 p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-center space-y-3 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Don&apos;t see the right position right now?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
              Send your profile to our talent recruitment inbox directly at{' '}
              <a
                href={`mailto:${HR_EMAIL}?subject=General%20Careers%20Application`}
                className="text-[#DE1D3A] font-semibold hover:underline"
              >
                {HR_EMAIL}
              </a>{' '}
              and mention your core specialization.
            </p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
