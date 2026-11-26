'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  ShieldCheck,
  FileText,
  DollarSign,
  Wrench,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MapPin,
  Utensils,
  ChefHat,
  Flame,
  Snowflake,
  Sparkles,
  Layers,
  Building2,
  Check,
  Share2
} from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function Blog() {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeSection, setActiveSection] = useState('what-is-commercial-kitchen-equipment');
  const [copiedLink, setCopiedLink] = useState(false);

  const tableOfContents = [
    { id: 'what-is-commercial-kitchen-equipment', title: '1. What Is Commercial Kitchen Equipment?' },
    { id: 'buying-factors-checklist', title: '2. Buying Factors & Checklist' },
    { id: 'equipment-by-kitchen-zone', title: '3. Equipment by Kitchen Zone' },
    { id: 'checklist-by-business-type', title: '4. Checklist by Business Type' },
    { id: 'equipment-comparison-table', title: '5. Price & Specification Comparison' },
    { id: 'budgeting-and-roi', title: '6. Budgeting, ROI & Contingency' },
    { id: 'step-by-step-kitchen-setup', title: '7. Step-by-Step Kitchen Setup' },
    { id: 'fssai-and-safety-compliance', title: '8. FSSAI, Safety & Compliance' },
    { id: 'choose-reliable-manufacturer', title: '9. Choosing a Manufacturer / Supplier' },
    { id: 'common-mistakes-to-avoid', title: '10. Common Mistakes to Avoid' },
    { id: 'kerala-and-pan-india-supply', title: '11. Kerala & Pan-India Supply' },
    { id: 'faqs', title: '12. Frequently Asked Questions' },
    { id: 'conclusion-cta', title: '13. Conclusion & Consultation' },
  ];

  const faqs = [
    {
      q: 'Is FSSAI registration required for commercial kitchen equipment?',
      a: 'FSSAI registration or licensing applies to the food business itself, not the equipment directly — but inspectors do check that equipment meets hygiene and food-safety standards (easy-to-clean surfaces, correct storage temperatures, pest-proofing). The license category depends on your business type, turnover, and scale.',
    },
    {
      q: 'SS304 vs SS202 stainless steel — which is better for kitchens?',
      a: "SS304 contains more nickel and chromium, so it resists corrosion and staining better — it's the standard for food-contact surfaces, sinks, and wet areas. SS202 is cheaper and less corrosion-resistant; it's fine for frames or non-food-contact panels, but not for direct food contact or constantly wet areas.",
    },
    {
      q: 'Should I buy standard or custom-built equipment?',
      a: 'Standard equipment is faster to source, cheaper, and works well for conventional layouts. Custom-built equipment costs more and takes longer to fabricate, but is worth it for irregular spaces, tight footprints, or a menu that needs a non-standard setup.',
    },
    {
      q: 'How much does commercial kitchen equipment cost in India?',
      a: 'Costs vary widely by category and capacity — a basic range costs a fraction of a combi oven or walk-in cold room. Refer to our detailed Price Comparison Table in Section 5 for indicative costs across 13 core machinery categories. Budget essentials first and add 10–15% contingency for installation and incidental costs.',
    },
    {
      q: 'Single-phase or three-phase power — which do I need?',
      a: "Light equipment (small ranges, undercounter fridges, mixers) typically runs on single-phase power. Higher-capacity equipment — large refrigeration compressors, combi ovens, dishwashers, and heavy-duty motors — usually needs three-phase power. Confirm your site's available supply before finalizing equipment, since upgrading the power connection can add significant cost.",
    },
    {
      q: 'Can I mix domestic and commercial equipment in my kitchen?',
      a: "Domestic appliances aren't built for continuous commercial use — they lack the duty cycles, build quality, and certifications inspectors look for. Core cooking, refrigeration, and prep equipment should be commercial-grade to hold up under daily peak-hour use and pass food-safety inspection.",
    },
    {
      q: 'Do you supply and install equipment outside Kerala?',
      a: 'Yes — we deliver and install pan-India. On-site commissioning is provided across Kerala, with remote support and coordinated installation assistance for projects in other states.',
    },
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const copyPageUrl = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = tableOfContents.length - 1; i >= 0; i--) {
        const el = document.getElementById(tableOfContents[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(tableOfContents[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tableOfContents]);

  return (
    <PageWrapper>
      {/* Top Hero Section */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 bg-[#0F172A] text-white overflow-hidden border-b border-slate-800">
        {/* Background ambient lighting */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#DE1D3A]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#DE1D3A]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-400 mb-6 font-sans">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-600">/</span>
            <Link href="/blog" className="text-slate-300 hover:text-white transition-colors">Blog</Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200 font-medium truncate max-w-xs sm:max-w-none">
              Commercial Kitchen Equipment India Guide
            </span>
          </nav>

          <div className="max-w-4xl space-y-6">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#DE1D3A]/20 text-[#ff6b81] border border-[#DE1D3A]/30">
                <Sparkles className="w-3.5 h-3.5" />
                2026 Buying Guide
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-300 border border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                FSSAI &amp; BIS Standards
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-300 border border-slate-700">
                <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                India Price Breakdown
              </span>
            </div>

            {/* Single Semantic H1 */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight font-display tracking-tight text-white">
              Commercial Kitchen Equipment in India:{' '}
              <span className="text-[#ec3d57] [text-shadow:_0_2px_14px_rgba(222,29,58,0.25)]">
                2026 Complete Buying Guide
              </span>
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400 pt-2 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#DE1D3A]" />
                <span className="text-slate-200 font-medium">Cobolt Technical Engineering Team</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span>Updated for 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-500" />
                <span>18 min read</span>
              </div>
              <button
                type="button"
                onClick={copyPageUrl}
                className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer ml-auto"
                title="Copy Guide Link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? 'Copied URL!' : 'Share Guide'}</span>
              </button>
            </div>

            {/* Introduction Lead Paragraphs */}
            <div className="space-y-4 pt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
              <p>
                <Link href="/" className="text-white font-semibold underline decoration-[#DE1D3A] underline-offset-4 hover:text-[#DE1D3A] transition-colors">
                  Commercial kitchen equipment
                </Link>{' '}
                includes cooking appliances, refrigeration units, food preparation machines, and stainless steel workstations used in restaurants and professional kitchens. Choosing the right equipment depends on your menu, available space, power and gas supply, budget, and future business needs.
              </p>
              <p className="text-slate-400 text-sm sm:text-base">
                This comprehensive guide explains the different types of commercial kitchen equipment, their uses, essential features, kitchen planning, maintenance, and important factors to consider before buying in India.
              </p>
            </div>

            {/* Quick Action Jump Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#equipment-comparison-table"
                className="px-5 py-2.5 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-xs sm:text-sm font-semibold rounded-md shadow-lg shadow-[#DE1D3A]/25 transition-all duration-200 flex items-center gap-2"
              >
                <span>View Price Comparison Table</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/restaurant-hotel-kitchen-equipment-india"
                className="px-5 py-2.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white text-xs sm:text-sm font-semibold rounded-md border border-slate-700 transition-all duration-200"
              >
                Hotel &amp; Restaurant Turnkey Setups
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout with Sticky TOC Sidebar */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Table of Contents Accordion */}
          <div className="lg:hidden mb-10 bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
            <button
              type="button"
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="w-full flex items-center justify-between font-bold text-slate-900 text-sm"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#DE1D3A]" />
                Table of Contents (Jump to Section)
              </span>
              {mobileTocOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {mobileTocOpen && (
              <ul className="mt-4 pt-3 border-t border-slate-200 space-y-2 text-xs font-medium text-slate-700">
                {tableOfContents.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className={`block py-1 px-2 rounded hover:bg-slate-100 transition-colors ${
                        activeSection === item.id ? 'text-[#DE1D3A] font-bold bg-red-50' : ''
                      }`}
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Desktop Sticky Table of Contents (Col 1-4) */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-28 space-y-6">
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200 text-slate-900 font-bold text-base font-display">
                  <BookOpen className="w-5 h-5 text-[#DE1D3A]" />
                  <span>Guide Outline</span>
                </div>
                <nav className="mt-4">
                  <ul className="space-y-1.5 text-xs">
                    {tableOfContents.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`block py-1.5 px-3 rounded-lg transition-all ${
                              isActive
                                ? 'bg-[#DE1D3A] text-white font-semibold shadow-sm'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                            }`}
                          >
                            {item.title}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Consultation Card */}
                <div className="mt-6 pt-5 border-t border-slate-200 text-left">
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl p-4 shadow">
                    <p className="text-xs uppercase tracking-wider text-[#ff6b81] font-bold">Direct Assistance</p>
                    <p className="text-sm font-semibold text-white mt-1">Need a custom equipment quote?</p>
                    <p className="text-xs text-slate-300 mt-1">Speak directly with our kitchen engineers.</p>
                    <div className="mt-3 flex flex-col gap-2">
                      <a
                        href="tel:+919061782023"
                        className="flex items-center justify-center gap-2 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>+91 9061782023</span>
                      </a>
                      <Link
                        href="/contact"
                        className="flex items-center justify-center gap-2 bg-slate-700/80 hover:bg-slate-700 text-slate-200 text-xs font-medium py-1.5 px-3 rounded-lg transition-colors"
                      >
                        <span>Request Custom Layout</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Article Body (Col 5-12) */}
            <article className="lg:col-span-8 space-y-16 text-slate-800 leading-relaxed font-sans">

              {/* ============================================================
                  SECTION 1: WHAT IS COMMERCIAL KITCHEN EQUIPMENT
                  ============================================================ */}
              <section id="what-is-commercial-kitchen-equipment" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 01</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    What Is Commercial Kitchen Equipment and Why Does the Right Choice Matter?
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Commercial kitchen equipment refers to professional-grade appliances and tools designed for frequent, high-volume food preparation in restaurants, hotels, cafés, and other food businesses. Unlike domestic kitchen appliances, commercial equipment is built to handle heavier workloads, larger quantities, and continuous kitchen operations. Choosing the right equipment helps improve cooking efficiency, maintain food quality, and control operating costs.
                </p>

                <div className="bg-slate-50 border-l-4 border-[#DE1D3A] p-5 rounded-r-xl space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">
                    Commercial Kitchen Equipment vs Domestic Kitchen Appliances
                  </h3>
                  <p className="text-sm text-slate-700">
                    Domestic appliances are designed for everyday household cooking, while commercial equipment is made for demanding professional kitchens. Commercial models generally offer higher capacity, more durable construction, and features suited to frequent use.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">
                    The right equipment can improve kitchen performance in several ways:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/40 transition-colors shadow-sm">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-900 text-sm mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#DE1D3A] shrink-0" />
                        <span>Faster Food Preparation</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Suitable cooking and preparation equipment helps kitchen staff handle multiple orders efficiently during peak lunch and dinner hours.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/40 transition-colors shadow-sm">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-900 text-sm mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#DE1D3A] shrink-0" />
                        <span>Consistent Food Quality</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Reliable temperature control and cooking performance help maintain identical taste and texture across every plate served.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/40 transition-colors shadow-sm">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-900 text-sm mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#DE1D3A] shrink-0" />
                        <span>Better Hygiene</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Easy-to-clean food-grade SS304 surfaces and food-safe materials prevent cross-contamination and support strict kitchen sanitation.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/40 transition-colors shadow-sm">
                      <div className="flex items-center gap-2.5 font-semibold text-slate-900 text-sm mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#DE1D3A] shrink-0" />
                        <span>Lower Long-Term Costs</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Durable, appropriately sized equipment reduces emergency repair calls, energy waste, food spoilage, and frequent replacements.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-700 italic border-t border-slate-100 pt-3">
                  Selecting equipment based on actual kitchen requirements helps restaurants maintain smooth operations without overspending on unnecessary capacity or features.
                </p>
              </section>

              {/* ============================================================
                  SECTION 2: BUYING FACTORS & CHECKLIST
                  ============================================================ */}
              <section id="buying-factors-checklist" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 02</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    What Factors Should You Check Before Buying Commercial Kitchen Equipment?
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Before buying commercial kitchen equipment in India, evaluate how well each machine fits your kitchen&apos;s daily operations. The right choice should support your menu, handle busy service hours, fit the available space, and remain affordable to operate and maintain.
                </p>

                <p className="text-sm font-semibold text-slate-800">
                  Use this checklist to compare equipment before making a purchase:
                </p>

                {/* Table 1: Buying Factor Checklist */}
                <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white font-semibold">
                        <th className="py-3 px-4 border-b border-slate-800 w-1/4">Buying Factor</th>
                        <th className="py-3 px-4 border-b border-slate-800 w-2/5">What to Check</th>
                        <th className="py-3 px-4 border-b border-slate-800 w-1/3">Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Menu &amp; Kitchen Needs</td>
                        <td className="py-3 px-4">Identify the dishes you prepare and the equipment required for each cooking process.</td>
                        <td className="py-3 px-4 text-slate-600">Helps avoid buying unnecessary machines or missing essential equipment.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Capacity &amp; Peak-Hour Output</td>
                        <td className="py-3 px-4">Check how many portions or batches the equipment can produce during your busiest hours.</td>
                        <td className="py-3 px-4 text-slate-600">Prevents delays and reduces the risk of overloading equipment.</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Space &amp; Physical Fit</td>
                        <td className="py-3 px-4">Measure doorways, lifts, ceiling height, installation space, and required ventilation clearances.</td>
                        <td className="py-3 px-4 text-slate-600">Ensures equipment can be delivered, installed, operated, and serviced safely.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Material &amp; Build Quality</td>
                        <td className="py-3 px-4">Compare SS304 and SS202 stainless steel, sheet thickness, welding quality, and surface finishing.</td>
                        <td className="py-3 px-4 text-slate-600">Helps assess durability, corrosion resistance, and suitability for the intended use.</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Power, Gas &amp; Water Requirements</td>
                        <td className="py-3 px-4">Confirm single-phase or three-phase electricity, voltage, gas type, water supply, and drainage needs.</td>
                        <td className="py-3 px-4 text-slate-600">Prevents installation problems and ensures compatibility with available utilities.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Operating Costs</td>
                        <td className="py-3 px-4">Estimate electricity, gas, water, labour, servicing, and replacement-part expenses.</td>
                        <td className="py-3 px-4 text-slate-600">Helps calculate the equipment&apos;s long-term ownership cost beyond its purchase price.</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Cleaning &amp; Maintenance</td>
                        <td className="py-3 px-4">Look for accessible components, smooth surfaces, removable parts, and simple cleaning procedures.</td>
                        <td className="py-3 px-4 text-slate-600">Reduces daily cleaning effort and supports food hygiene.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Warranty &amp; After-Sales Support</td>
                        <td className="py-3 px-4">Confirm warranty coverage, installation assistance, service availability, and spare-part support.</td>
                        <td className="py-3 px-4 text-slate-600">Helps reduce downtime when repairs or technical assistance are needed.</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-slate-900">Supplier Credibility</td>
                        <td className="py-3 px-4">Check GST invoices, verified customer reviews, business registration details, and showroom or service addresses.</td>
                        <td className="py-3 px-4 text-slate-600">Helps assess supplier reliability and provides documentation for future support.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Subtopic: Total Ownership Cost */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">Why Total Ownership Cost Matters</h3>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700">
                    <li>
                      <strong className="text-slate-900">Purchase price is just the tip:</strong> The lowest purchase price does not always mean the best value. Equipment that consumes more energy, requires frequent repairs, or takes longer to clean may cost more over time.
                    </li>
                    <li>
                      <strong className="text-slate-900">Compare lifetime operational metrics:</strong> Compare the initial price with expected operating expenses, maintenance requirements, and useful service life. This gives you a clearer picture of the equipment&apos;s long-term value.
                    </li>
                    <li>
                      <strong className="text-slate-900">Demand written specifications:</strong> Before placing an order, request the technical specifications, installation requirements, and warranty terms in writing. This helps you make an informed buying decision and avoid unexpected costs.
                    </li>
                  </ol>
                </div>
              </section>

              {/* ============================================================
                  SECTION 3: EQUIPMENT LIST BY KITCHEN ZONE
                  ============================================================ */}
              <section id="equipment-by-kitchen-zone" className="scroll-mt-28 space-y-8">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 03</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Commercial Kitchen Equipment List by Kitchen Zone
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  A commercial kitchen requires different types of equipment for food preparation, cooking, refrigeration, storage, serving, and cleaning. Organizing commercial kitchen equipment by workflow helps improve operational efficiency, maximize available space, and maintain food safety. The following equipment categories cover the essential requirements for restaurants, hotels, cafés, bakeries, cloud kitchens, and catering businesses.
                </p>

                {/* Zone 1: Cooking Equipment */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Flame className="w-5 h-5 text-[#DE1D3A]" />
                      Cooking Equipment (ranges, tandoors, fryers, griddles, combi ovens, bain-marie)
                    </h3>
                    <Link
                      href="/products/category/cooking-equipments"
                      className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore Cooking Line</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Commercial cooking equipment is essential for preparing food efficiently and consistently. The right equipment depends on the restaurant&apos;s menu, cooking methods, and daily production requirements.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="relative h-44 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <Image
                        src="/category/cooking.png"
                        alt="Commercial Cooking Equipment and Gas Ranges manufactured by Cobolt Machineries India"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      <p className="font-semibold text-slate-900">Common cooking equipment includes:</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li><strong>Commercial Cooking Ranges:</strong> Boiling, frying, sautéing, and multi-dish prep.</li>
                        <li><strong>Tandoor Ovens:</strong> For naan, roti, kebabs, and authentic tandoor dishes.</li>
                        <li><strong>Deep Fryers:</strong> Fast, even frying for snacks, chicken, and fries.</li>
                        <li><strong>Griddles:</strong> Dosa, burgers, sandwiches, and grilled meats.</li>
                        <li><strong>Combi Ovens:</strong> Steam + convection for roasting, baking, and steaming.</li>
                        <li><strong>Bain-Marie Units:</strong> Maintain cooked food at safe hot-holding temperatures.</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 italic">
                    Choosing equipment with the right capacity and energy efficiency helps kitchens manage peak-hour demand and maintain consistent food quality.
                  </p>
                </div>

                {/* Zone 2: Refrigeration & Cold Storage */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Snowflake className="w-5 h-5 text-sky-600" />
                      Refrigeration &amp; Cold Storage
                    </h3>
                    <Link
                      href="/products/category/refrigeration-items"
                      className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore Cold Storage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Commercial refrigeration equipment helps preserve ingredient freshness, maintain safe storage temperatures, and reduce food spoilage. Proper cold storage is critical for restaurants handling perishable ingredients.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">Essential refrigeration equipment includes:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>Reach-in Refrigerators:</strong> Convenient storage for frequently used ingredients.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>Walk-in Cold Rooms:</strong> High-capacity bulk storage for large commercial setups.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>Undercounter Refrigerators:</strong> Save valuable floor space with fast under-table reach.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>Deep Freezers:</strong> For storing frozen meat, seafood, ice creams, and bulk vegetables.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span><strong>Refrigerated Prep Tables:</strong> Combine chilled GN pan ingredient storage with cutting tops.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Zone 3: Food Preparation Equipment */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <ChefHat className="w-5 h-5 text-amber-600" />
                      Food Preparation Equipment
                    </h3>
                    <Link
                      href="/products/category/food-preparation-machines"
                      className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore Prep Machines</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Commercial food preparation equipment helps kitchen staff complete cutting, mixing, kneading, and ingredient preparation tasks efficiently. These machines reduce manual work and improve consistency during food production.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="relative h-44 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <Image
                        src="/category/food.png"
                        alt="Commercial Food Preparation Machines and Mixers manufactured by Cobolt Machineries"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      <p className="font-semibold text-slate-900">Common food preparation equipment includes:</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li><strong>Stainless Steel Preparation Tables:</strong> Hygienic, food-safe SS304 prep tops.</li>
                        <li><strong>Commercial Mixers:</strong> Planetary mixers for dough, batter, cream, and purees.</li>
                        <li><strong>Vegetable Cutters:</strong> High-speed disc slicers, dicers, and shredders.</li>
                        <li><strong>Dough Kneaders:</strong> Spiral kneaders for bakeries, parotta, and pizza dough.</li>
                        <li><strong>Food Processors:</strong> Heavy-duty blending, chopping, and emulsion processing.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Zone 4: Storage Racks, Shelving & Trolleys */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-indigo-600" />
                      Storage Racks, Shelving &amp; Trolleys
                    </h3>
                    <Link
                      href="/products/category/stainless-steel-fabrications"
                      className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore SS Fabrication</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Proper kitchen storage equipment helps organize ingredients, utensils, and supplies while keeping work areas clean and accessible. Durable stainless steel storage solutions are preferred because they resist rust and are simple to sanitize.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Stainless Steel Storage Racks:</strong> 3 to 5 tier slatted or solid storage.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Wall-Mounted Shelves:</strong> Maximize vertical wall clearance above workbenches.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Heavy-Duty Shelving Units:</strong> Built for 200kg+ dry bulk ingredient sacks.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Stainless Steel Trolleys:</strong> Multipurpose GN pan, service, and clearing trolleys.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Ingredient Storage Bins:</strong> Mobile bins with airtight lids for flour and sugar.</span>
                    </li>
                  </ul>
                </div>

                {/* Zone 5: Serving & Display Counters */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-rose-600" />
                    Serving &amp; Display Counters
                  </h3>
                  <p className="text-sm text-slate-700">
                    Serving and display counters bridge kitchen production with customer service, keeping hot items hot, cold desserts chilled, and dishes presentable.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Bain-Marie Hot Counters:</strong> Wet or dry well heating for buffet and canteen lines.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Refrigerated Display Cases:</strong> Curved glass counters for cakes, pastries, and salads.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Heated Display Warmers:</strong> For fried chicken, patties, and fast-food turnover.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Pass-Through Pick-Up Stations:</strong> Heat-lamp equipped counters for plating handover.</span>
                    </li>
                  </ul>
                </div>

                {/* Zone 6: Dishwashing & Sanitation Equipment */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-teal-600" />
                    Dishwashing &amp; Sanitation Equipment
                  </h3>
                  <p className="text-sm text-slate-700">
                    Commercial dishwashing and sanitation equipment helps maintain kitchen hygiene and supports efficient cleaning during daily operations. A properly organized washing area reduces cross-contamination risks and supports food safety practices.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Commercial Dishwashers:</strong> Under-counter and hood-type washers cleaning 30–60 racks/hour.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Stainless Steel Pot Washing Sinks:</strong> Deep double or triple compartment sink units.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Pre-Rinse Spray Units:</strong> High-pressure overhead sprays to blast away tough debris.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Dish Drying Racks &amp; Tables:</strong> Inflow and outflow SS roller tables for clean trays.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Handwashing Stations:</strong> Foot-operated or sensor knee-push hygienic taps.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Waste Collection Bins:</strong> SS mobile garbage bins with pedal-operated lids.</span>
                    </li>
                  </ul>
                </div>

                {/* Zone 7: Ventilation & Safety Equipment */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-red-600" />
                    Ventilation &amp; Safety Equipment
                  </h3>
                  <p className="text-sm text-slate-700">
                    Commercial kitchen ventilation and safety equipment helps manage heat, smoke, grease, and cooking fumes while maintaining a safer working environment.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Commercial Exhaust Hoods:</strong> Stainless steel island or box hoods with baffle grease filters.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Exhaust &amp; Fresh Air Blowers:</strong> High-CFM centrifugal fans removing smoke and balancing air pressure.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Ventilation Ducts:</strong> Galvanized iron or SS leak-proof grease ducting.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Fire Suppression Systems:</strong> Wet chemical automatic hood suppression for deep fryers and ranges.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Gas-Leak Detectors:</strong> Automatic sensor shutoff valves for commercial LPG pipelines.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Fire Extinguishers:</strong> Class K (wet chemical) and Class ABC fire extinguishers on wall mounts.</span>
                    </li>
                  </ul>
                </div>

                {/* Zone 8: Smallwares & Essential Utensils */}
                <div className="space-y-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-slate-600" />
                    Smallwares &amp; Essential Utensils
                  </h3>
                  <p className="text-sm text-slate-700">
                    Smallwares and kitchen utensils support everyday cooking, food preparation, portioning, and serving tasks. Although smaller than commercial kitchen machines, they are equally important for smooth kitchen operations.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Essential smallwares include: Commercial Pots and Pans, Chef Knives and Colour-Coded Cutting Boards, Mixing Bowls, Measuring Cups and Spoons, Food Storage Containers (GN pans &amp; airtight tubs), Ladles, Spatulas, and Tongs, Digital Weighing Scales for portion control, and Instant-Read Food Thermometers.
                  </p>
                </div>
              </section>

              {/* ============================================================
                  SECTION 4: CHECKLIST BY BUSINESS TYPE
                  ============================================================ */}
              <section id="checklist-by-business-type" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 04</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Restaurant Kitchen Equipment Checklist by Business Type
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  The commercial kitchen equipment required for a food business depends on its menu, service style, kitchen size, and daily production capacity. A café, cloud kitchen, fast-food outlet, and large hotel kitchen have different equipment requirements. Choosing equipment based on the business type helps reduce unnecessary investment, improve kitchen workflow, and maintain consistent food quality.
                </p>

                <div className="space-y-6">
                  {/* 1. Multi-Cuisine Restaurant */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-[#DE1D3A]" />
                      1. Multi-Cuisine Restaurant
                    </h3>
                    <p className="text-sm text-slate-700">
                      A multi-cuisine restaurant requires versatile commercial kitchen equipment to prepare different types of dishes, including Indian, Chinese, Continental, and Arabian cuisine. The kitchen should support multiple cooking methods while maintaining efficient food preparation and service.
                    </p>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs sm:text-sm space-y-2">
                      <p className="font-semibold text-slate-900">Essential Equipment Checklist:</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                        <li>• Commercial Gas Ranges (curries, sauces, boil)</li>
                        <li>• Chinese Cooking Ranges (high-heat wok burners)</li>
                        <li>• Commercial Deep Fryers (snacks, fries, chicken)</li>
                        <li>• Griddles and Hot Plates (grilling &amp; searing)</li>
                        <li>• Commercial Tandoor Ovens (naan, roti, tikkas)</li>
                        <li>• Commercial Refrigerators &amp; Freezers</li>
                        <li>• Stainless Steel Preparation Tables</li>
                        <li>• Exhaust Hoods &amp; Ventilation Systems</li>
                      </ul>
                    </div>
                  </div>

                  {/* 2. Café & Bakery */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <ChefHat className="w-5 h-5 text-[#DE1D3A]" />
                        2. Café &amp; Bakery
                      </h3>
                      <Link
                        href="/products/category/baking-equipments"
                        className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                      >
                        <span>View Bakery Machinery</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <p className="text-sm text-slate-700">
                      Cafés and bakeries require specialized equipment for baking, beverage preparation, food storage, and product display. Equipment selection depends on whether the business focuses on coffee, desserts, bread, pastries, or light meals.
                    </p>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs sm:text-sm space-y-2">
                      <p className="font-semibold text-slate-900">Essential Equipment Checklist:</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                        <li>• Commercial Baking Ovens (Deck &amp; Convection)</li>
                        <li>• Planetary Mixers (10L–40L for cake batters &amp; cream)</li>
                        <li>• Spiral Dough Kneaders (bread &amp; buns)</li>
                        <li>• Dough Proofers (temperature &amp; humidity control)</li>
                        <li>• Commercial Espresso Machines &amp; Grinders</li>
                        <li>• Reach-in Refrigerators &amp; Deep Freezers</li>
                        <li>• Refrigerated Glass Display Counters</li>
                        <li>• SS Work Tables with Granite / Poly Prep Tops</li>
                      </ul>
                    </div>
                  </div>

                  {/* 3. Cloud Kitchen */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-[#DE1D3A]" />
                      3. Cloud Kitchen
                    </h3>
                    <p className="text-sm text-slate-700">
                      A cloud kitchen operates primarily through online orders and delivery services, making efficient food preparation, packaging, and order handling essential. Unlike dine-in restaurants, cloud kitchens generally require less customer-facing equipment.
                    </p>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs sm:text-sm space-y-2">
                      <p className="font-semibold text-slate-900">Essential Equipment Checklist:</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                        <li>• Compact Heavy-Duty Commercial Cooking Ranges</li>
                        <li>• High-Recovery Deep Fryers &amp; Griddles</li>
                        <li>• Vertical Commercial Refrigerators (SS Reach-ins)</li>
                        <li>• Stainless Steel Preparation &amp; Cutting Tables</li>
                        <li>• Commercial Food Processors &amp; Vegetable Dicers</li>
                        <li>• Vertical Storage Racks &amp; Dry Inventory Shelves</li>
                        <li>• Dedicated Food Packaging &amp; Sealing Stations</li>
                        <li>• High-CFM Exhaust Hoods &amp; Fresh Air Intake</li>
                      </ul>
                    </div>
                  </div>

                  {/* 4. Fast Food / QSR */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Flame className="w-5 h-5 text-[#DE1D3A]" />
                      4. Fast Food / QSR
                    </h3>
                    <p className="text-sm text-slate-700">
                      Quick Service Restaurants (QSRs) require commercial kitchen equipment designed for speed, consistency, and high-volume food preparation. Equipment should help staff prepare standardized menu items quickly during busy service hours.
                    </p>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs sm:text-sm space-y-2">
                      <p className="font-semibold text-slate-900">Essential Equipment Checklist:</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                        <li>• Double-Tank Commercial Deep Fryers with Timers</li>
                        <li>• Heavy Flat-Top Griddles (Burgers, Shawarma)</li>
                        <li>• Contact Panini &amp; Sandwich Grills</li>
                        <li>• Commercial Refrigerators &amp; Fast Under-counter Freezers</li>
                        <li>• Refrigerated Sandwich / Burger Prep Counters</li>
                        <li>• Hot Holding Cabinets &amp; Fry Dump Stations</li>
                        <li>• SS Wall Shelves &amp; Condiment Dispensers</li>
                        <li>• High-Velocity Exhaust Hoods</li>
                      </ul>
                    </div>
                  </div>

                  {/* 5. Hotel, Canteen & Large Commercial Kitchen */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-[#DE1D3A]" />
                      5. Hotel, Canteen &amp; Large Commercial Kitchen
                    </h3>
                    <p className="text-sm text-slate-700">
                      Large-scale hospitality kitchens require heavy-duty industrial equipment built to handle continuous cooking cycles for hundreds or thousands of patrons per meal.
                    </p>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs sm:text-sm space-y-2">
                      <p className="font-semibold text-slate-900">Essential Equipment Checklist:</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                        <li>• Tilting Boiling Pans &amp; Steam Cooking Kettles</li>
                        <li>• 10 to 20 Tray GN Combi Ovens (Programmable)</li>
                        <li>• Walk-in Chiller &amp; Freezer Cold Rooms</li>
                        <li>• Hood-Type or Conveyor Dishwashers</li>
                        <li>• Long Bain-Marie Serving Counters &amp; Heated Trolleys</li>
                        <li>• Heavy-Duty SS 304 Fabrication Workbenches &amp; Sinks</li>
                        <li>• Wet Scrubber Exhaust Ventilation Systems</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 5: COMPARISON & PRICE TABLE
                  ============================================================ */}
              <section id="equipment-comparison-table" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 05</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Commercial Kitchen Equipment Comparison Table
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Choosing the right commercial kitchen equipment requires comparing capacity, price, stainless steel quality, power requirements, and suitability for different food businesses. The table below provides an overview of commonly used commercial kitchen equipment in India to help restaurant owners, hotel operators, and food entrepreneurs plan their kitchen investments.
                </p>

                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">
                    Commercial Kitchen Equipment Price and Specification Comparison (India, 2026)
                  </h3>

                  {/* Table 2: 13 Items Comparison */}
                  <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-slate-900 text-white font-semibold">
                          <th className="py-3 px-3.5 border-b border-slate-800">Equipment Type</th>
                          <th className="py-3 px-3.5 border-b border-slate-800">Typical Capacity Range</th>
                          <th className="py-3 px-3.5 border-b border-slate-800 text-[#ff8093]">Indicative Price Range</th>
                          <th className="py-3 px-3.5 border-b border-slate-800">SS Grade</th>
                          <th className="py-3 px-3.5 border-b border-slate-800">Power Requirement</th>
                          <th className="py-3 px-3.5 border-b border-slate-800">Best for Business Type</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Commercial Gas Range</td>
                          <td className="py-3 px-3.5">2–6 burners</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹15,000–₹1,50,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">LPG / PNG</td>
                          <td className="py-3 px-3.5">Restaurants, hotels, cloud kitchens</td>
                        </tr>
                        <tr className="hover:bg-slate-50 bg-slate-50/50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Commercial Deep Fryer</td>
                          <td className="py-3 px-3.5">6–30 L</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹12,000–₹1,20,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">Gas / Electric</td>
                          <td className="py-3 px-3.5">QSR, fast-food outlets</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Commercial Tandoor</td>
                          <td className="py-3 px-3.5">1–2 cooking chambers</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹12,000–₹80,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304 body</td>
                          <td className="py-3 px-3.5">Gas / Charcoal</td>
                          <td className="py-3 px-3.5">Indian restaurants, hotels</td>
                        </tr>
                        <tr className="hover:bg-slate-50 bg-slate-50/50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Combi Oven</td>
                          <td className="py-3 px-3.5">6–20 GN trays</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹3,50,000–₹15,00,000</td>
                          <td className="py-3 px-3.5">SS 304</td>
                          <td className="py-3 px-3.5">Electric / Gas</td>
                          <td className="py-3 px-3.5">Hotels, bakeries, large kitchens</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Commercial Refrigerator</td>
                          <td className="py-3 px-3.5">300–1,400 L</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹25,000–₹1,80,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">Electric</td>
                          <td className="py-3 px-3.5">Restaurants, cafés, hotels</td>
                        </tr>
                        <tr className="hover:bg-slate-50 bg-slate-50/50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Deep Freezer</td>
                          <td className="py-3 px-3.5">200–600 L</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹18,000–₹1,00,000</td>
                          <td className="py-3 px-3.5">Model-dependent</td>
                          <td className="py-3 px-3.5">Electric</td>
                          <td className="py-3 px-3.5">Restaurants, cloud kitchens</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Stainless Steel Prep Table</td>
                          <td className="py-3 px-3.5">4–6 ft length</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹8,000–₹40,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">Not required</td>
                          <td className="py-3 px-3.5">All commercial kitchens</td>
                        </tr>
                        <tr className="hover:bg-slate-50 bg-slate-50/50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Planetary Mixer</td>
                          <td className="py-3 px-3.5">10–40 L</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹25,000–₹1,00,000</td>
                          <td className="py-3 px-3.5">SS 304 food-contact bowl</td>
                          <td className="py-3 px-3.5">Electric</td>
                          <td className="py-3 px-3.5">Bakeries, cafés</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Dough Kneader</td>
                          <td className="py-3 px-3.5">10–40 kg/batch</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹25,000–₹1,50,000</td>
                          <td className="py-3 px-3.5">SS 304 food-contact parts</td>
                          <td className="py-3 px-3.5">Electric</td>
                          <td className="py-3 px-3.5">Bakeries, hotels</td>
                        </tr>
                        <tr className="hover:bg-slate-50 bg-slate-50/50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Bain-Marie Counter</td>
                          <td className="py-3 px-3.5">3–6 GN pans</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹12,000–₹50,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">Gas / Electric</td>
                          <td className="py-3 px-3.5">Hotels, canteens, buffets</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Stainless Steel Storage Rack</td>
                          <td className="py-3 px-3.5">3–5 shelves</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹7,000–₹20,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">Not required</td>
                          <td className="py-3 px-3.5">All commercial kitchens</td>
                        </tr>
                        <tr className="hover:bg-slate-50 bg-slate-50/50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Commercial Dishwasher</td>
                          <td className="py-3 px-3.5">30–60 racks/hour</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹1,00,000–₹4,00,000</td>
                          <td className="py-3 px-3.5">SS 304</td>
                          <td className="py-3 px-3.5">Electric</td>
                          <td className="py-3 px-3.5">Hotels, restaurants, canteens</td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                          <td className="py-3 px-3.5 font-bold text-slate-900">Commercial Exhaust Hood</td>
                          <td className="py-3 px-3.5">6–12 ft length</td>
                          <td className="py-3 px-3.5 font-semibold text-[#DE1D3A]">₹15,000–₹1,00,000</td>
                          <td className="py-3 px-3.5">SS 202 / 304</td>
                          <td className="py-3 px-3.5">Electric fan (separate)</td>
                          <td className="py-3 px-3.5">Restaurants, hotels, QSR</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="text-xs text-slate-500 italic mt-2">
                    *Note: Prices are approximate planning estimates for the Indian market, not verified supplier quotations. Actual prices, specifications, stainless steel grades, and power requirements vary by manufacturer and model. GST, delivery, and installation may be additional.
                  </p>
                </div>

                {/* Subtopic: What to Consider When Comparing */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900">What to Consider When Comparing Commercial Kitchen Equipment</h3>
                  <p className="text-sm text-slate-700">
                    When purchasing commercial kitchen equipment, businesses should evaluate more than the initial price. Important factors include:
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li>• <strong>Capacity:</strong> Choose equipment according to daily food production and peak-hour demand.</li>
                    <li>• <strong>Stainless Steel Grade:</strong> SS 304 is generally preferred for corrosion-resistant food-contact surfaces, while SS 202 may be used for suitable non-food-contact applications.</li>
                    <li>• <strong>Power Requirements:</strong> Check electrical load, single-phase or three-phase compatibility, and gas connections before installation.</li>
                    <li>• <strong>Maintenance:</strong> Consider cleaning requirements, spare parts availability, warranty, and after-sales service.</li>
                    <li>• <strong>Business Suitability:</strong> Select equipment based on menu requirements, available kitchen space, and operational workflow.</li>
                  </ul>
                  <p className="text-xs text-slate-600 pt-2 border-t border-slate-200">
                    Comparing commercial kitchen equipment by capacity, material quality, power requirements, and price helps businesses make informed purchasing decisions. For accurate specifications and pricing, request a quotation based on the required equipment model, kitchen layout, and production capacity.
                  </p>
                </div>
              </section>

              {/* ============================================================
                  SECTION 6: BUDGETING & ROI
                  ============================================================ */}
              <section id="budgeting-and-roi" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 06</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    How Much Should You Budget for Commercial Kitchen Equipment in India?
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  The budget for commercial kitchen equipment in India depends on the type of food business, kitchen size, menu requirements, and daily production capacity. A small café or cloud kitchen may require fewer machines, while a multi-cuisine restaurant or hotel kitchen needs a larger investment in cooking, refrigeration, preparation, and storage equipment.
                </p>

                {/* 3 Tier Budgeting */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">
                    Essentials-First Budgeting Approach
                  </h3>
                  <p className="text-sm text-slate-700">
                    An essentials-first budgeting approach helps restaurant owners invest in the most important commercial kitchen equipment before purchasing additional machines. This strategy reduces unnecessary startup expenses and ensures the kitchen has the equipment required for daily food preparation and service.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-xs font-bold text-red-600 uppercase tracking-wide">Tier 1</span>
                      <h4 className="text-sm font-bold text-slate-900 mt-0.5">Essential Equipment</h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Commercial cooking ranges, refrigerators, freezers, SS preparation tables, washing sinks, and ventilation systems necessary for day-1 service.
                      </p>
                    </div>
                    <div className="p-3.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">Tier 2</span>
                      <h4 className="text-sm font-bold text-slate-900 mt-0.5">Operational Equipment</h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Commercial food processors, planetary mixers, storage racks, and serving counters that boost productivity and streamline workflow.
                      </p>
                    </div>
                    <div className="p-3.5 bg-white rounded-lg border border-slate-200">
                      <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">Tier 3</span>
                      <h4 className="text-sm font-bold text-slate-900 mt-0.5">Expansion Equipment</h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Specialized automated ovens, combi units, dishwashers, and additional capacity added as customer demand and revenue increase.
                      </p>
                    </div>
                  </div>
                </div>

                {/* ROI Formula & Worked Example */}
                <div className="border border-slate-200 rounded-xl p-5 bg-white shadow-sm space-y-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#DE1D3A]" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Calculating ROI and Payback Period on Equipment
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700">
                    Return on Investment (ROI) helps restaurant owners understand the financial benefits of purchasing commercial kitchen equipment. Equipment that reduces labour time, improves productivity, or lowers operating expenses can provide measurable long-term savings.
                  </p>

                  <div className="bg-slate-900 text-white rounded-lg p-4 font-mono text-xs sm:text-sm">
                    <p className="text-slate-400 text-xs uppercase font-sans tracking-wider mb-1">Labour Cost Savings Formula</p>
                    <code>Monthly Labour Savings = Daily Hours Saved × Labour Cost per Hour × Working Days per Month</code>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 space-y-3">
                    <p className="font-bold text-sm text-slate-900">
                      Worked Example: Commercial Vegetable Cutting Machine
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Consider a restaurant purchasing a commercial vegetable cutting machine for ₹60,000.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 block">Equipment Cost</span>
                        <strong className="text-slate-900 font-bold">₹60,000</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 block">Daily Hours Saved</span>
                        <strong className="text-slate-900 font-bold">2 hours</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 block">Labour Cost / Hour</span>
                        <strong className="text-slate-900 font-bold">₹100</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-slate-200">
                        <span className="text-slate-500 block">Working Days / Mo</span>
                        <strong className="text-slate-900 font-bold">26 days</strong>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-slate-800 pt-2 border-t border-slate-200">
                      <p><strong>Step 1: Calculate Monthly Labour Savings</strong>: 2 × ₹100 × 26 = <strong>₹5,200 / month</strong></p>
                      <p><strong>Step 2: Calculate Annual Labour Savings</strong>: ₹5,200 × 12 = <strong>₹62,400 / year</strong></p>
                      <p><strong>Step 3: Calculate Payback Period</strong>: Equipment Investment ÷ Monthly Net Savings = ₹60,000 ÷ ₹5,200 = <strong className="text-[#DE1D3A]">11.5 months</strong></p>
                      <p><strong>Step 4: Calculate First-Year ROI</strong>: [ (₹62,400 − ₹60,000) ÷ ₹60,000 ] × 100 = <strong className="text-emerald-600">4%</strong></p>
                    </div>

                    <p className="text-xs text-slate-600 italic">
                      In this simplified example, the commercial vegetable cutting machine recovers its initial investment in approximately 12 months. Actual ROI depends on electricity consumption, maintenance costs, equipment utilization, and whether the time saved translates into reduced labour expenses or additional productive output.
                    </p>
                  </div>
                </div>

                {/* Contingency Budgeting */}
                <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Contingency Budgeting (10–15% for Installation and Unexpected Costs)
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700">
                    Restaurant owners should reserve an additional <strong>10–15% of their commercial kitchen equipment budget</strong> for installation and unexpected expenses. This helps manage additional costs that may arise during kitchen setup.
                  </p>
                  <p className="text-xs font-semibold text-slate-900">Common additional expenses include:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                    <li>• Equipment transportation and delivery charges</li>
                    <li>• Installation and commissioning charges</li>
                    <li>• Electrical wiring, MCBs, and power upgrades</li>
                    <li>• Gas pipeline connections, regulators &amp; safety valves</li>
                    <li>• Exhaust ducting and ventilation adjustments</li>
                    <li>• Plumbing lines and grease trap drainage modifications</li>
                    <li>• Additional on-site stainless steel fabrication work</li>
                  </ul>
                  <div className="bg-white p-3 rounded-lg border border-amber-200 text-xs sm:text-sm text-slate-800">
                    <p className="font-bold text-slate-900 mb-1">Example: For an Equipment Budget of ₹5,00,000</p>
                    <p>• Equipment Budget: ₹5,00,000</p>
                    <p>• 10% Contingency Reserve: ₹50,000 | 15% Contingency Reserve: ₹75,000</p>
                    <p className="font-bold text-[#DE1D3A] mt-1">Recommended Total Planning Budget: ₹5,50,000–₹5,75,000</p>
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 7: STEP-BY-STEP KITCHEN SETUP
                  ============================================================ */}
              <section id="step-by-step-kitchen-setup" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 07</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Step-by-Step: How to Set Up Your Restaurant Kitchen Equipment
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Setting up a restaurant kitchen requires careful planning, the right commercial kitchen equipment, and a layout that supports efficient food preparation. Following a structured installation process helps restaurant owners avoid unnecessary expenses, improve kitchen workflow, and maintain food safety standards.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      step: 'Step 1',
                      title: 'Finalize Your Restaurant Menu and Concept',
                      desc: 'Start by deciding your restaurant type, menu, and expected daily order volume. A multi-cuisine restaurant, café, cloud kitchen, or fast-food outlet will have different equipment requirements. Identify your main cooking methods (frying, grilling, baking, steaming, or refrigeration) to avoid purchasing unnecessary machines.',
                    },
                    {
                      step: 'Step 2',
                      title: 'Measure Your Kitchen Space and Plan the Layout',
                      desc: 'Measure the available kitchen space, including floor area, ceiling height, entrances, and utility connection points. Divide the kitchen into functional areas for food storage, preparation, cooking, plating, washing, and waste disposal. Arrange equipment to support smooth, non-crisscrossing movement.',
                    },
                    {
                      step: 'Step 3',
                      title: 'Confirm Power, Gas, and Water Requirements',
                      desc: 'Before purchasing equipment, check whether your kitchen has the necessary electrical, gas, water, and drainage connections. Verify voltage, power load, and phase requirements (single-phase vs 3-phase). Qualified technicians should verify utility compatibility before installation.',
                    },
                    {
                      step: 'Step 4',
                      title: 'Finalize Your Commercial Kitchen Equipment List',
                      desc: 'Prepare a detailed equipment checklist based on your menu, kitchen capacity, and available space. Include specifications such as equipment dimensions, production capacity, stainless steel grade, energy requirements, and cleaning needs.',
                    },
                    {
                      step: 'Step 5',
                      title: 'Plan Kitchen Ventilation and Safety Systems',
                      desc: 'Commercial kitchens generate heat, smoke, grease, and steam during cooking. Plan suitable exhaust hoods, ducting, fresh-air supply, and ventilation systems according to the cooking equipment installed. Include appropriate fire protection systems, emergency shutoffs, and non-slip flooring.',
                    },
                    {
                      step: 'Step 6',
                      title: 'Compare Commercial Kitchen Equipment Suppliers',
                      desc: 'Compare suppliers based on equipment specifications, material quality, warranty coverage, installation assistance, and after-sales support rather than price alone. Check whether the supplier offers equipment customization, spare parts, servicing, and technical assistance.',
                    },
                    {
                      step: 'Step 7',
                      title: 'Obtain FSSAI Registration or Licence and Local Approvals',
                      desc: 'Before starting restaurant operations in India, obtain the applicable FSSAI registration or licence based on your business eligibility. Check additional requirements such as local trade licences, fire safety approvals, building permissions, and other applicable regulatory clearances.',
                    },
                    {
                      step: 'Step 8',
                      title: 'Install and Test Commercial Kitchen Equipment',
                      desc: 'Install equipment according to manufacturer instructions, approved kitchen layouts, and applicable safety requirements. Ensure cooking ranges, refrigeration systems, ovens, and exhaust hoods are positioned correctly. Test temperature controls, gas connections, electrical functions, water supply, and ventilation before regular operations.',
                    },
                    {
                      step: 'Step 9',
                      title: 'Conduct a Trial Kitchen Service',
                      desc: 'Run a trial service using your planned restaurant menu before opening to customers. Test equipment performance, food preparation times, staff movement, storage accessibility, and order handling to resolve workflow delays or capacity bottlenecks.',
                    },
                    {
                      step: 'Step 10',
                      title: 'Train Staff on Equipment Operation and Maintenance',
                      desc: 'Train kitchen employees to operate commercial cooking equipment safely and efficiently. Explain correct operating procedures, daily cleaning routines, temperature monitoring, preventive maintenance, and emergency safety practices. Regular staff training helps improve equipment lifespan and reduce interruptions.',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors shadow-sm">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DE1D3A]/10 text-[#DE1D3A]">
                          {item.step}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-1">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 border-l-4 border-slate-900 p-4 rounded-r-lg text-xs sm:text-sm text-slate-700">
                  <strong>Final Tip:</strong> A successful restaurant kitchen setup depends on choosing equipment that matches your menu, production capacity, available space, and budget. Proper planning, professional installation, and regular maintenance help create an efficient commercial kitchen that supports long-term business growth.
                </div>
              </section>

              {/* ============================================================
                  SECTION 8: FSSAI, SAFETY & COMPLIANCE
                  ============================================================ */}
              <section id="fssai-and-safety-compliance" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 08</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    FSSAI, Safety, and Compliance Requirements for Commercial Kitchens in India
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Commercial kitchens in India must follow applicable food safety, equipment safety, and local regulatory requirements to operate legally and safely. Restaurant owners should verify FSSAI registration or licensing, electrical and gas equipment standards, fire protection systems, and municipal approvals before starting operations.
                </p>

                {/* FSSAI */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      FSSAI Registration and Licensing Requirements
                    </h3>
                    <a
                      href="https://foscos.fssai.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>FSSAI FoSCoS Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-slate-700">
                    The Food Safety and Standards Authority of India (FSSAI) regulates food safety standards for food businesses, including restaurants, cafés, cloud kitchens, bakeries, and catering establishments. Restaurant owners must obtain the appropriate FSSAI registration or licence based on their business category, turnover, and applicable eligibility criteria.
                  </p>
                  <p className="text-xs font-semibold text-slate-900">Commercial kitchens should follow relevant hygiene and sanitation requirements, including:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                    <li>• Maintaining clean food preparation and storage areas.</li>
                    <li>• Using food-safe equipment and suitable food-contact surfaces (SS 304).</li>
                    <li>• Providing proper refrigeration and temperature control.</li>
                    <li>• Preventing cross-contamination between raw and cooked foods.</li>
                    <li>• Maintaining safe water supply, drainage, and waste disposal systems.</li>
                    <li>• Training food handlers in hygiene and safe food handling practices.</li>
                  </ul>
                </div>

                {/* BIS / ISI Certification */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      BIS / ISI Certification for Commercial Kitchen Equipment
                    </h3>
                    <a
                      href="https://www.bis.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Bureau of Indian Standards</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-slate-700">
                    The Bureau of Indian Standards (BIS) establishes quality and safety standards for various electrical and gas appliances used in India. When purchasing commercial kitchen equipment, restaurant owners should check whether the product falls under mandatory BIS certification requirements.
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    <li>• <strong>Electrical equipment:</strong> Check safety standards for commercial ovens, fryers, mixers, and refrigerators.</li>
                    <li>• <strong>Gas equipment:</strong> Verify relevant standards for gas burners, cooking ranges, regulators, and piping valves.</li>
                    <li>• <strong>ISI certification:</strong> Look for a valid ISI mark where BIS certification is mandatory under QCOs.</li>
                    <li>• <strong>Electrical safety:</strong> Ensure suitable earthing, overload protection, and compatible voltage/phase connections.</li>
                    <li>• <strong>Supplier verification:</strong> Request product specifications, safety documentation, and test reports.</li>
                  </ul>
                  <p className="text-xs text-slate-500 italic">
                    Not every commercial kitchen appliance requires an ISI mark. Mandatory certification depends on the product category and applicable Quality Control Orders.
                  </p>
                </div>

                {/* Fire Safety & Municipal Requirements */}
                <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Flame className="w-5 h-5 text-red-600" />
                    Fire Safety and Local Municipal Requirements
                  </h3>
                  <p className="text-sm text-slate-700">
                    Fire safety is an important part of commercial kitchen planning, particularly in restaurants using LPG, high-temperature cooking equipment, and deep fryers. Restaurant owners should install appropriate safety systems and obtain the necessary approvals based on local regulations.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                    <li>• <strong>Fire protection:</strong> Suitable fire extinguishers and kitchen fire-suppression systems.</li>
                    <li>• <strong>Ventilation:</strong> Properly designed exhaust hoods and ducting to remove heat and grease.</li>
                    <li>• <strong>Gas safety:</strong> Safe LPG storage bank, approved copper/seamless pipes, emergency shutoffs.</li>
                    <li>• <strong>Emergency exits:</strong> Clear escape routes and illuminated fire exit signage.</li>
                    <li>• <strong>Municipal approvals:</strong> Applicable trade licences, building permissions, health NOCs.</li>
                    <li>• <strong>Fire NOC:</strong> Confirm whether a Fire No Objection Certificate is legally required for the premises.</li>
                  </ul>
                  <p className="text-xs text-slate-500 italic">
                    Fire safety and municipal requirements vary by state, local authority, building type, and restaurant capacity. FSSAI licensing does not replace other legally required approvals.
                  </p>
                </div>
              </section>

              {/* ============================================================
                  SECTION 9: CHOOSING A MANUFACTURER / SUPPLIER
                  ============================================================ */}
              <section id="choose-reliable-manufacturer" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 09</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    How to Choose a Reliable Commercial Kitchen Equipment Manufacturer or Supplier
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Choosing a reliable commercial kitchen equipment manufacturer or supplier is essential for building an efficient and long-lasting restaurant kitchen. A good supplier should offer quality equipment, customization options, transparent pricing, and dependable after-sales support.
                </p>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <h3 className="text-base font-bold text-slate-900 mb-1">1. Customization Capability</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Every commercial kitchen has different space, menu, and operational requirements. Choose a manufacturer that offers customized stainless steel kitchen equipment, worktables, cooking ranges, storage units, and preparation counters. Customization helps businesses maximize available kitchen space and improve workflow.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <h3 className="text-base font-bold text-slate-900 mb-1">2. After-Sales Service and Spare Parts Availability</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Reliable after-sales support is important for reducing equipment downtime and maintaining smooth restaurant operations. Check whether the supplier provides installation assistance, maintenance services, technical support, and replacement spare parts with prompt service response times.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <h3 className="text-base font-bold text-slate-900 mb-1">3. Clear Warranty Terms in Writing</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Always request written warranty details before purchasing commercial kitchen equipment. Verify the warranty period, covered components (compressors, motors, heating elements), exclusions, service charges, and whether technician visit charges are included.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <h3 className="text-base font-bold text-slate-900 mb-1">4. Transparent and Itemized Pricing</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      A trustworthy commercial kitchen equipment supplier should provide a detailed quotation clearly mentioning equipment model, dimensions, stainless steel grade, production capacity, power requirements, GST, transportation, and installation charges.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <h3 className="text-base font-bold text-slate-900 mb-1">5. Supplier Credibility and Customer Reviews</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Verify business credentials, valid GST registration, customer testimonials, previous commercial kitchen installation projects, physical showroom or manufacturing facility, and clear contact details. Whenever possible, visit the manufacturer to inspect fabrication standards.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border-l-4 border-[#DE1D3A] p-4 rounded-r-lg text-xs sm:text-sm text-slate-700">
                  <strong>Final Tip:</strong> The best commercial kitchen equipment supplier is not necessarily the one offering the lowest price. Prioritize equipment quality, customization, reliable service, clear warranty terms, and long-term value to make a more informed purchasing decision.
                </div>
              </section>

              {/* ============================================================
                  SECTION 10: COMMON MISTAKES TO AVOID
                  ============================================================ */}
              <section id="common-mistakes-to-avoid" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 10</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Common Mistakes to Avoid When Buying Commercial Kitchen Equipment
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Buying commercial kitchen equipment without proper planning can lead to unnecessary expenses, inefficient kitchen operations, and frequent maintenance problems. Restaurant owners should consider their menu, kitchen space, equipment specifications, and long-term operating costs before making a purchase.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      num: '1',
                      title: 'Buying Equipment Before Finalizing the Menu and Kitchen Layout',
                      mistake: 'Purchasing equipment before deciding on your restaurant menu and kitchen layout can result in unnecessary machines, insufficient workspace, and poor kitchen workflow.',
                      avoid: 'Finalize your menu, expected order volume, and cooking methods first. Prepare a commercial kitchen layout that identifies suitable locations for cooking, preparation, refrigeration, storage, and washing equipment.',
                    },
                    {
                      num: '2',
                      title: 'Choosing Commercial Kitchen Equipment Based on Price Alone',
                      mistake: 'Low-priced commercial kitchen equipment may have higher maintenance costs, lower energy efficiency, or shorter service life.',
                      avoid: 'Compare equipment quality, stainless steel grade, energy consumption, warranty coverage, spare parts availability, and after-sales service. Focus on long-term value rather than the initial purchase price alone.',
                    },
                    {
                      num: '3',
                      title: 'Ignoring Equipment Dimensions, Power Requirements, and Cleaning Time',
                      mistake: "Equipment that does not fit the available space or match the kitchen's electrical connections can create installation problems and additional expenses. Complex cleaning requirements also increase staff workload.",
                      avoid: 'Verify equipment dimensions, installation clearance, voltage, single-phase or three-phase power requirements, and cleaning procedures before purchasing. Choose equipment that is easy to operate, clean, and maintain.',
                    },
                    {
                      num: '4',
                      title: 'Choosing Undersized Refrigeration or Ventilation Systems',
                      mistake: 'Refrigerators with insufficient storage capacity struggle to handle peak inventory requirements. Inadequate ventilation leads to excessive heat, smoke, grease accumulation, and uncomfortable working conditions.',
                      avoid: 'Select commercial refrigeration equipment based on food storage volume, temperature requirements, and expected business growth. Plan exhaust hoods and ventilation systems according to cooking equipment, heat output, and safety standards.',
                    },
                    {
                      num: '5',
                      title: 'Skipping Written Equipment Specifications and Warranty Terms',
                      mistake: 'Purchasing equipment without documented specifications or warranty conditions can lead to disputes over product quality, performance, and maintenance responsibilities.',
                      avoid: 'Request a detailed quotation that includes equipment model, dimensions, material specifications, capacity, power requirements, warranty period, installation charges, and after-sales support conditions. Keep copies of invoices and manuals.',
                    },
                  ].map((item) => (
                    <div key={item.num} className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-100 text-[#DE1D3A] font-bold text-xs flex items-center justify-center shrink-0">
                          {item.num}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600">
                        <strong className="text-slate-800">The Mistake:</strong> {item.mistake}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-700 bg-emerald-50/70 p-2.5 rounded-lg border border-emerald-100">
                        <strong>How to avoid it:</strong> {item.avoid}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ============================================================
                  SECTION 11: KERALA & PAN-INDIA SUPPLY
                  ============================================================ */}
              <section id="kerala-and-pan-india-supply" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 11</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Buying Commercial Kitchen Equipment in Kerala &amp; Across India
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Finding a reliable commercial kitchen equipment supplier in Kerala is important for restaurants, hotels, cafés, bakeries, cloud kitchens, and catering businesses. Choosing a supplier that offers quality equipment, customization, installation assistance, and after-sales support can help businesses set up efficient kitchens and reduce long-term maintenance costs.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                      <MapPin className="w-5 h-5 text-[#DE1D3A]" />
                      <h3>Suppliers in Malappuram, Kerala</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700">
                      For businesses looking for commercial kitchen equipment in Malappuram, <strong>Cobolt Machineries</strong>, based in Manjeri, Kerala, supplies commercial kitchen equipment and customized stainless steel kitchen solutions.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Its product range includes commercial cooking ranges, shawarma and shawaya machines, bakery equipment, stainless steel worktables, food counters, and food warming equipment. Cobolt Machineries also offers commercial kitchen planning, equipment customization, installation assistance, maintenance support, and spare parts services.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                      <Building2 className="w-5 h-5 text-[#DE1D3A]" />
                      <h3>Supply Across Kerala &amp; Pan-India</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Restaurant owners in <strong>Kozhikode, Kochi, Thrissur, Palakkad</strong>, and other parts of Kerala can rely on Cobolt Machineries for tailored equipment suitable for their kitchen requirements.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      <strong>Cobolt Machineries provides commercial kitchen equipment solutions with delivery services across India</strong>, supporting businesses setting up new kitchens or upgrading existing facilities with reliable transport, installation, and AMC backup.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl p-5 sm:p-6 shadow space-y-3">
                  <h3 className="text-lg font-bold text-white">Get Commercial Kitchen Equipment for Your Business</h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Whether you are opening a restaurant, expanding a bakery, or setting up a cloud kitchen, choosing equipment based on your menu, kitchen layout, and production capacity is essential.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/restaurant-hotel-kitchen-equipment-india"
                      className="px-4 py-2 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-xs sm:text-sm font-semibold rounded-md transition-colors"
                    >
                      Explore Restaurant Turnkey Solutions
                    </Link>
                    <Link
                      href="/contact"
                      className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors"
                    >
                      Contact Our Manjeri Engineering Team
                    </Link>
                  </div>
                </div>
              </section>

              {/* ============================================================
                  SECTION 12: FAQS
                  ============================================================ */}
              <section id="faqs" className="scroll-mt-28 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#DE1D3A]">Section 12</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-1">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-white overflow-hidden transition-all shadow-sm"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(idx)}
                          className="w-full py-4 px-5 flex items-center justify-between text-left font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-50 transition-colors"
                          aria-expanded={isOpen}
                        >
                          <span className="flex items-center gap-3 pr-4">
                            <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-mono flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span>{faq.q}</span>
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-[#DE1D3A] shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 bg-slate-50/50 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ============================================================
                  SECTION 13: CONCLUSION & CALL TO ACTION
                  ============================================================ */}
              <section id="conclusion-cta" className="scroll-mt-28 pt-6">
                <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-8 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden text-left">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#DE1D3A]/20 rounded-full blur-[100px] pointer-events-none" />
                  
                  <div className="relative z-10 space-y-5 max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#ff6b81]">
                      Start Your Kitchen Build Right
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight text-white">
                      Ready to Plan or Upgrade Your Commercial Kitchen?
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                      Whether you are setting up a high-volume restaurant in Kerala, a dark kitchen in Bengaluru, or an industrial cafeteria across India, Cobolt Machineries manufactures and supplies certified commercial kitchen solutions tailored to your floor plan and menu.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href="/contact"
                        className="px-6 py-3 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-sm font-semibold rounded-lg shadow-lg shadow-[#DE1D3A]/30 transition-all flex items-center gap-2"
                      >
                        <span>Request Free Equipment Consultation</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href="tel:+919061782023"
                        className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-lg border border-slate-700 transition-colors flex items-center gap-2"
                      >
                        <Phone className="w-4 h-4 text-emerald-400" />
                        <span>Call +91 9061782023</span>
                      </a>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#DE1D3A]" /> SS 304 Food-Grade Build
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#DE1D3A]" /> Pan-India Delivery &amp; Setup
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#DE1D3A]" /> Comprehensive AMC &amp; Spares
                      </span>
                    </div>
                  </div>
                </div>
              </section>

            </article>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
