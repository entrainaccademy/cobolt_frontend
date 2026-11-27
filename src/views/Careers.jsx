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
  Sparkles,
  Zap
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
      'Yes! For the Electrician role, both fresh ITI graduates and experienced candidates are encouraged to apply. For the Senior Accountant role, 3–5 years of relevant accounting experience is required. We also welcome trainee applications via hr@entraineduhub.com.',
  },
  {
    question: 'What happens if there is no current opening matching my profile?',
    answer:
      'You can still submit an unsolicited application by emailing hr@entraineduhub.com with "General Careers Application" as the subject line. Our HR team retains qualified resumes in our active talent pool for future requirements.',
  },
];

export default function Careers() {
  const [selectedRole, setSelectedRole] = useState('all'); // 'all' | 'electrician' | 'accountant' | 'sales'
  const [expandedFaq, setExpandedFaq] = useState(null);

  const showElectrician = selectedRole === 'all' || selectedRole === 'electrician';
  const showAccountant = selectedRole === 'all' || selectedRole === 'accountant';
  const showSales = selectedRole === 'all' || selectedRole === 'sales';

  return (
    <PageWrapper>
      {/* ===================== PAGE HEADER ===================== */}
      <section className="relative pt-32 pb-12 sm:pt-36 sm:pb-16 bg-[#F8FAFC] border-b border-[#E5E7EB]/60 overflow-hidden text-left">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] font-display tracking-tight">
              Careers at <span className="text-[#DE1D3A]">Cobolt Machineries</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
              Explore our 3 active job openings in Manjeri, Veemboor, Kerala. All positions are full-time and on-site at our corporate and manufacturing facility.
            </p>
          </div>
        </div>
      </section>

      {/* ===================== JOB OPENINGS SECTION ===================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">

          {/* View Filter / Tab Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 font-display">
                Current Openings (3 Active Vacancies)
              </span>
            </div>

            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80 text-xs font-medium self-start sm:self-auto flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setSelectedRole('all')}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all cursor-pointer font-semibold ${
                  selectedRole === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Vacancies (3)
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('electrician')}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all cursor-pointer font-semibold ${
                  selectedRole === 'electrician'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Electrician
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('accountant')}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all cursor-pointer font-semibold ${
                  selectedRole === 'accountant'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Senior Accountant
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('sales')}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all cursor-pointer font-semibold ${
                  selectedRole === 'sales'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Billing &amp; Sales Executive
              </button>
            </div>
          </div>

          {/* Vacancies Grid: 3 Columns on Large Screens */}
          <div
            className={`grid gap-8 items-stretch ${
              selectedRole === 'all'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1 max-w-4xl mx-auto'
            }`}
          >

            {/* ==================== VACANCY 1: ELECTRICIAN ==================== */}
            {showElectrician && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between divide-y divide-slate-200 hover:border-slate-300 transition-colors">
                {/* Header Area */}
                <div className="p-6 sm:p-8 space-y-5 bg-gradient-to-b from-amber-50/40 to-white">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display tracking-tight">
                        Electrician
                      </h2>
                    </div>

                    <a
                      href={getMailtoUrl('Electrician')}
                      className="px-5 py-2.5 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shrink-0 self-start sm:self-auto"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Apply Now</span>
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    Join the Cobolt Machineries Team! We are looking for suitable and skilled candidates to handle machinery wiring, control panels, testing, and electrical maintenance.
                  </p>

                  {/* Meta Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <MapPin className="w-3.5 h-3.5 text-[#DE1D3A]" />
                      Manjeri, Veemboor, Kerala
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                      ITI Qualification (Electrician Trade)
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      Freshers &amp; Experienced
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <Building2 className="w-3.5 h-3.5 text-slate-600" />
                      Full-Time | On-Site
                    </span>
                  </div>
                </div>

                {/* 1. Job Description */}
                <div className="p-6 sm:p-8 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Job Description
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    We are looking for suitable and skilled candidates to join our electrical engineering team. You will be responsible for single and 3-phase wiring, electrical control assembly, component testing, and routine maintenance of commercial kitchen equipment and food machinery.
                  </p>
                </div>

                {/* 2. Key Responsibilities */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-2">
                    {[
                      'Assemble, wire, and connect electrical circuits in commercial kitchen machinery.',
                      'Install and test electrical control panels, thermostats, relays, and switches.',
                      'Diagnose and troubleshoot electrical issues during machine assembly and testing.',
                      'Ensure all electrical wiring conforms to industrial safety standards.',
                      'Assist with machinery pre-delivery inspections and quality assurance.',
                      'Provide support during machine installation and maintenance activities.',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Eligibility & Qualifications */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Eligibility &amp; Requirements
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-sans">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">ITI Qualification (Electrician Trade)</strong> – Mandatory
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">Experience:</strong> Both freshers and experienced candidates can apply.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        Basic knowledge of industrial wiring, motors, and electrical safety standards.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        Ability to work well with manufacturing teams and follow technical diagrams.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Footer Action Row */}
                <div className="p-6 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                  <div className="text-xs text-slate-600 font-sans text-center sm:text-left space-y-0.5">
                    <p>
                      Location: <strong className="text-slate-900">Manjeri, Veemboor, Kerala</strong> | <strong className="text-slate-900">Full-Time</strong>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Send CV to: <span className="text-[#DE1D3A] font-semibold">{HR_EMAIL}</span>
                    </p>
                  </div>
                  <a
                    href={getMailtoUrl('Electrician')}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Apply via Email</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}


            {/* ==================== VACANCY 2: SENIOR ACCOUNTANT ==================== */}
            {showAccountant && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between divide-y divide-slate-200 hover:border-slate-300 transition-colors">
                {/* Header Area */}
                <div className="p-6 sm:p-8 space-y-5 bg-gradient-to-b from-slate-50/50 to-white">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display tracking-tight">
                        Senior Accountant
                      </h2>
                    </div>

                    <a
                      href={getMailtoUrl('Senior Accountant')}
                      className="px-5 py-2.5 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shrink-0 self-start sm:self-auto"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Apply Now</span>
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    We are looking for an experienced and detail-oriented Senior Accountant to manage accounting operations, financial records, and statutory documentation.
                  </p>

                  {/* Meta Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <MapPin className="w-3.5 h-3.5 text-[#DE1D3A]" />
                      Manjeri, Veemboor, Kerala
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      3–5 Years Experience
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                      B.Com (Mandatory) / M.Com (Preferred)
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <Building2 className="w-3.5 h-3.5 text-slate-600" />
                      Full-Time | On-Site
                    </span>
                  </div>
                </div>

                {/* 1. Job Description */}
                <div className="p-6 sm:p-8 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Job Description
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    We are looking for an experienced and detail-oriented Senior Accountant to manage accounting operations, financial records, and documentation. The ideal candidate should have strong accounting knowledge and practical experience in financial management.
                  </p>
                </div>

                {/* 2. Key Responsibilities */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-2">
                    {[
                      'Manage daily accounting operations and financial transactions.',
                      'Maintain accurate financial records and prepare reports.',
                      'Handle accounts payable, receivable, and bank reconciliation.',
                      'Manage GST, taxation, and other statutory documentation.',
                      'Prepare invoices, financial statements, and reports.',
                      'Handle import and export documentation.',
                      'Coordinate with internal teams and external parties.',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Requirements */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Requirements
                  </h3>
                  <ul className="space-y-2">
                    {[
                      '3–5 years of relevant accounting experience.',
                      'Strong knowledge of accounting principles.',
                      'Good working knowledge of MS Excel and accounting software.',
                      'Experience in import and export documentation is preferred.',
                      'Good communication and organizational skills.',
                      'Ability to work independently and manage responsibilities efficiently.',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Qualification */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Qualification
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-sans">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">Bachelor&apos;s Degree in Commerce (B.Com)</strong> – Mandatory
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">Master&apos;s Degree in Commerce (M.Com)</strong> – Preferred
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Footer Action Row */}
                <div className="p-6 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                  <div className="text-xs text-slate-600 font-sans text-center sm:text-left space-y-0.5">
                    <p>
                      Location: <strong className="text-slate-900">Manjeri, Veemboor, Kerala</strong> | <strong className="text-slate-900">Full-Time</strong>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Send CV to: <span className="text-[#DE1D3A] font-semibold">{HR_EMAIL}</span>
                    </p>
                  </div>
                  <a
                    href={getMailtoUrl('Senior Accountant')}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Apply via Email</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}


            {/* ==================== VACANCY 3: BILLING & SALES EXECUTIVE ==================== */}
            {showSales && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between divide-y divide-slate-200 hover:border-slate-300 transition-colors">
                {/* Header Area */}
                <div className="p-6 sm:p-8 space-y-5 bg-gradient-to-b from-slate-50/50 to-white">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display tracking-tight">
                        Billing &amp; Sales Executive
                      </h2>
                    </div>

                    <a
                      href={getMailtoUrl('Sales Executive')}
                      className="px-5 py-2.5 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 shrink-0 self-start sm:self-auto"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Apply Now</span>
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    We’re seeking a target-driven Sales Executive to manage enquiries, follow up with leads, recommend suitable equipment, and close sales through digital channels.
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <MapPin className="w-3.5 h-3.5 text-[#DE1D3A]" />
                      Manjeri, Veemboor, Kerala
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      Full-Time | Office-Based
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      No Field Sales (100% Desk)
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 bg-slate-50">
                      Male Candidates Preferred
                    </span>
                  </div>
                </div>

                {/* 1. Job Summary */}
                <div className="p-6 sm:p-8 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Job Summary
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    We’re seeking a target-driven Sales Executive to manage enquiries, follow up with leads, recommend suitable equipment, and close sales through digital channels. You will consult with restaurants, bakeries, catering operations, and commercial kitchen clients, preparing technical quotations and closing orders with 100% office-based operations and zero field travel.
                  </p>
                </div>

                {/* 2. Key Responsibilities */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-2">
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
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Required Skills */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Required Skills
                  </h3>
                  <ul className="space-y-2">
                    {[
                      'Inside sales, tele-sales, or B2B sales experience.',
                      'Strong communication, negotiation, and closing skills.',
                      'Excellent phone and WhatsApp business communication.',
                      'Basic knowledge of CRM, Excel / Google Sheets, and corporate email.',
                      'Ability to understand and explain technical products.',
                      'Strong follow-up and record-maintenance skills.',
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Preferred Experience & Qualification */}
                <div className="p-6 sm:p-8 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] font-display">
                    Preferred Experience &amp; Qualification
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-sans">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">Experience:</strong> Prior experience in machinery, commercial kitchen equipment, hospitality equipment, or a related industry is preferred.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">Qualification:</strong> Practical sales ability, communication skills, product understanding, and proven closing ability will be given priority over formal degrees.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Footer Action Row */}
                <div className="p-6 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                  <div className="text-xs text-slate-600 font-sans text-center sm:text-left space-y-0.5">
                    <p>
                      Location: <strong className="text-slate-900">Manjeri / Veemboor</strong> | <strong className="text-slate-900">Office-Based</strong>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Send CV to: <span className="text-[#DE1D3A] font-semibold">{HR_EMAIL}</span>
                    </p>
                  </div>
                  <a
                    href={getMailtoUrl('Sales Executive')}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#DE1D3A] hover:bg-[#c51831] text-white font-poppins font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Apply via Email</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* ===================== FAQS ===================== */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-[#DE1D3A] font-bold text-xs uppercase tracking-widest font-sans">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-display">
              Careers FAQ
            </h2>
            <p className="text-[#64748B] text-xs sm:text-sm">
              Quick answers to common questions about working at Cobolt Machineries.
            </p>
          </div>

          <div className="space-y-3 text-left">
            {FAQS.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-200 shadow-sm"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-slate-800 hover:text-[#DE1D3A] transition-colors cursor-pointer"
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
                        className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100 pt-3"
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
          <div className="mt-12 p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-3 shadow-sm">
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
