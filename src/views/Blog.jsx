'use client';

import React, { useState, useEffect, useMemo } from 'react';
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
  Share2,
  Search,
  Calculator,
  SlidersHorizontal,
  X,
  Award,
  TrendingDown,
  HelpCircle,
  Truck,
  MessageSquare
} from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function Blog() {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0); // first FAQ open by default
  const [activeSection, setActiveSection] = useState('what-is-commercial-kitchen-equipment');
  const [copiedLink, setCopiedLink] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  // Interactive Table filters & search
  const [tableSearch, setTableSearch] = useState('');
  const [tableFilter, setTableFilter] = useState('All');

  // Business Type Checklist Active Tab
  const [activeBusinessType, setActiveBusinessType] = useState('multi-cuisine');

  // Kitchen Zone Active Tab
  const [activeZone, setActiveZone] = useState('all');

  const tableOfContents = [
    { id: 'what-is-commercial-kitchen-equipment', title: '1. What Is Commercial Kitchen Equipment?' },
    { id: 'buying-factors-checklist', title: '2. Buying Factors & Checklist' },
    { id: 'equipment-by-kitchen-zone', title: '3. Equipment List by Kitchen Zone' },
    { id: 'checklist-by-business-type', title: '4. Checklist by Business Type' },
    { id: 'equipment-comparison-table', title: '5. Price & Specification Comparison' },
    { id: 'budgeting-and-roi', title: '6. Budgeting, ROI & Contingency' },
    { id: 'step-by-step-kitchen-setup', title: '7. Step-by-Step Setup Guide' },
    { id: 'fssai-and-safety-compliance', title: '8. FSSAI, Safety & Compliance' },
    { id: 'choose-reliable-manufacturer', title: '9. Choosing a Manufacturer / Supplier' },
    { id: 'common-mistakes-to-avoid', title: '10. Common Mistakes to Avoid' },
    { id: 'kerala-and-pan-india-supply', title: '11. Kerala & Pan-India Supply' },
    { id: 'faqs', title: '12. Frequently Asked Questions' },
    { id: 'conclusion-cta', title: '13. Turnkey Consultation' },
  ];

  const comparisonTableData = [
    {
      type: 'Commercial Gas Range',
      category: 'Cooking',
      capacity: '2–6 burners',
      price: '₹15,000–₹1,50,000',
      priceMin: 15000,
      grade: 'SS 202 / 304',
      power: 'LPG / PNG',
      bestFor: 'Restaurants, hotels, cloud kitchens',
    },
    {
      type: 'Commercial Deep Fryer',
      category: 'Cooking',
      capacity: '6–30 L',
      price: '₹12,000–₹1,20,000',
      priceMin: 12000,
      grade: 'SS 202 / 304',
      power: 'Gas / Electric',
      bestFor: 'QSR, fast-food outlets',
    },
    {
      type: 'Commercial Tandoor',
      category: 'Cooking',
      capacity: '1–2 cooking chambers',
      price: '₹12,000–₹80,000',
      priceMin: 12000,
      grade: 'SS 202 / 304 body',
      power: 'Gas / Charcoal',
      bestFor: 'Indian restaurants, hotels',
    },
    {
      type: 'Combi Oven',
      category: 'Bakery & Ovens',
      capacity: '6–20 GN trays',
      price: '₹3,50,000–₹15,00,000',
      priceMin: 350000,
      grade: 'SS 304',
      power: 'Electric / Gas',
      bestFor: 'Hotels, bakeries, large kitchens',
    },
    {
      type: 'Commercial Refrigerator',
      category: 'Refrigeration',
      capacity: '300–1,400 L',
      price: '₹25,000–₹1,80,000',
      priceMin: 25000,
      grade: 'SS 202 / 304',
      power: 'Electric',
      bestFor: 'Restaurants, cafés, hotels',
    },
    {
      type: 'Deep Freezer',
      category: 'Refrigeration',
      capacity: '200–600 L',
      price: '₹18,000–₹1,00,000',
      priceMin: 18000,
      grade: 'Model-dependent',
      power: 'Electric',
      bestFor: 'Restaurants, cloud kitchens',
    },
    {
      type: 'Stainless Steel Prep Table',
      category: 'Fabrication',
      capacity: '4–6 ft length',
      price: '₹8,000–₹40,000',
      priceMin: 8000,
      grade: 'SS 202 / 304',
      power: 'Not required',
      bestFor: 'All commercial kitchens',
    },
    {
      type: 'Planetary Mixer',
      category: 'Food Prep',
      capacity: '10–40 L',
      price: '₹25,000–₹1,00,000',
      priceMin: 25000,
      grade: 'SS 304 food-contact bowl',
      power: 'Electric',
      bestFor: 'Bakeries, cafés',
    },
    {
      type: 'Dough Kneader',
      category: 'Food Prep',
      capacity: '10–40 kg/batch',
      price: '₹25,000–₹1,50,000',
      priceMin: 25000,
      grade: 'SS 304 food-contact parts',
      power: 'Electric',
      bestFor: 'Bakeries, hotels',
    },
    {
      type: 'Bain-Marie Counter',
      category: 'Serving',
      capacity: '3–6 GN pans',
      price: '₹12,000–₹50,000',
      priceMin: 12000,
      grade: 'SS 202 / 304',
      power: 'Gas / Electric',
      bestFor: 'Hotels, canteens, buffets',
    },
    {
      type: 'Stainless Steel Storage Rack',
      category: 'Fabrication',
      capacity: '3–5 shelves',
      price: '₹7,000–₹20,000',
      priceMin: 7000,
      grade: 'SS 202 / 304',
      power: 'Not required',
      bestFor: 'All commercial kitchens',
    },
    {
      type: 'Commercial Dishwasher',
      category: 'Sanitation',
      capacity: '30–60 racks/hour',
      price: '₹1,00,000–₹4,00,000',
      priceMin: 100000,
      grade: 'SS 304',
      power: 'Electric',
      bestFor: 'Hotels, restaurants, canteens',
    },
    {
      type: 'Commercial Exhaust Hood',
      category: 'Ventilation',
      capacity: '6–12 ft length',
      price: '₹15,000–₹1,00,000',
      priceMin: 15000,
      grade: 'SS 202 / 304',
      power: 'Electric fan (separate)',
      bestFor: 'Restaurants, hotels, QSR',
    },
  ];

  const filteredComparisonTable = useMemo(() => {
    return comparisonTableData.filter((item) => {
      const matchesSearch =
        item.type.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.bestFor.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.grade.toLowerCase().includes(tableSearch.toLowerCase());
      const matchesFilter = tableFilter === 'All' || item.category === tableFilter;
      return matchesSearch && matchesFilter;
    });
  }, [tableSearch, tableFilter]);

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

  const copyPageUrl = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Calculate reading progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, currentProgress)));
      }

      // Track active section for table of contents
      const scrollPosition = window.scrollY + 240;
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
      {/* Top Sticky Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-transparent z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#DE1D3A] via-[#ec3d57] to-[#DE1D3A] transition-all duration-150 ease-out shadow-sm"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* =========================================================================
          HERO SECTION: Authoritative Editorial Header with Standard Clean Theme
          ========================================================================= */}
      <header className="relative pt-32 pb-16 bg-[#F8FAFC] border-b border-[#E5E7EB]/70 overflow-hidden">
        {/* Subtle grid pattern matching About.jsx and Services.jsx */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10">
          <div className="max-w-4xl space-y-6">
            
            {/* Category / Topic Tag & Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DE1D3A]/10 text-[#DE1D3A] border border-[#DE1D3A]/20">
                <Sparkles className="w-3.5 h-3.5" />
                Commercial Kitchen Guide 2026
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white text-slate-700 border border-slate-200 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                FSSAI &amp; BIS Compliance
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white text-slate-700 border border-slate-200 shadow-xs">
                <DollarSign className="w-3.5 h-3.5 text-amber-600" />
                India Price Benchmarks
              </span>
            </div>

            {/* Main Single Semantic H1 */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#111827] font-display leading-[1.15] tracking-tight">
              Commercial Kitchen Equipment in India:{' '}
              <span className="text-[#DE1D3A] inline-block">
                2026 Complete Buying Guide
              </span>
            </h1>

            {/* Author, Editorial Meta & Social Share Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 pb-3 border-y border-slate-200/80 text-xs sm:text-sm text-slate-500">
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                    CM
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold leading-tight">Cobolt Engineering Editorial</p>
                    <p className="text-xs text-slate-500">Commercial Kitchen Specialists, Kerala</p>
                  </div>
                </div>
                <div className="hidden sm:block h-6 w-px bg-slate-200" />
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Published January 2026</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>18 min read</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyPageUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                  title="Share this guide"
                >
                  <Share2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>{copiedLink ? 'Copied URL!' : 'Share Guide'}</span>
                </button>
              </div>
            </div>

            {/* Lead Introductory Statement */}
            <div className="space-y-4 pt-2 text-base sm:text-lg text-slate-700 leading-relaxed font-sans">
              <p>
                <Link
                  href="/"
                  className="text-slate-950 font-bold underline decoration-[#DE1D3A] decoration-2 underline-offset-4 hover:text-[#DE1D3A] transition-colors"
                >
                  Commercial kitchen equipment
                </Link>{' '}
                includes cooking appliances, refrigeration units, food preparation machines, and stainless steel workstations used in restaurants and professional kitchens. Choosing the right equipment depends on your menu, available space, power and gas supply, budget, and future business needs.
              </p>
              <p className="text-slate-600 text-sm sm:text-base">
                This comprehensive guide explains the different types of commercial kitchen equipment, their uses, essential features, kitchen planning, maintenance, and important factors to consider before buying in India.
              </p>
            </div>

            {/* Executive Quick Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Price Range</span>
                <span className="text-sm sm:text-base font-extrabold text-[#111827]">₹8,000 – ₹15L+</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Across 13 core items</span>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Primary Steel</span>
                <span className="text-sm sm:text-base font-extrabold text-[#111827]">SS 304 Food-Safe</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">SS 202 for frames</span>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Compliance</span>
                <span className="text-sm sm:text-base font-extrabold text-emerald-600">FSSAI &amp; BIS/ISI</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Hygiene standards</span>
              </div>
              <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Contingency</span>
                <span className="text-sm sm:text-base font-extrabold text-[#DE1D3A]">10% – 15%</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Install &amp; utilities</span>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#equipment-comparison-table"
                className="px-5 py-2.5 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-md shadow-[#DE1D3A]/25 hover:shadow-lg transition-all duration-200 flex items-center gap-2 group"
              >
                <span>Jump to Equipment Comparison Table</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href="/restaurant-hotel-kitchen-equipment-india"
                className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 hover:text-slate-900 text-xs sm:text-sm font-semibold rounded-lg border border-slate-200 shadow-2xs transition-all duration-200 flex items-center gap-1.5"
              >
                <span>Turnkey Restaurant Solutions</span>
              </Link>
            </div>

          </div>
        </div>
      </header>

      {/* =========================================================================
          MAIN LAYOUT: 12-Column Grid with Floating Sticky Sidebar & Rich Article
          ========================================================================= */}
      <main className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Mobile TOC Drawer Toggle */}
          <div className="lg:hidden mb-8 bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-xs">
            <button
              type="button"
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="w-full flex items-center justify-between font-bold text-slate-900 text-sm cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#DE1D3A]" />
                <span>Table of Contents (Jump to Section)</span>
              </span>
              {mobileTocOpen ? <ChevronUp className="w-4 h-4 text-slate-600" /> : <ChevronDown className="w-4 h-4 text-slate-600" />}
            </button>
            {mobileTocOpen && (
              <ul className="mt-4 pt-3 border-t border-slate-200 space-y-1 text-xs font-medium text-slate-700">
                {tableOfContents.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      className={`block py-1.5 px-2.5 rounded-md transition-colors ${
                        activeSection === item.id
                          ? 'text-[#DE1D3A] font-bold bg-red-50'
                          : 'hover:bg-slate-100'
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
            
            {/* ===================================================================
                DESKTOP STICKY SIDEBAR (Col 1-4)
                =================================================================== */}
            <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6">
              
              {/* Navigation Card */}
              <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-5 shadow-xs">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
                  <div className="flex items-center gap-2 font-display font-extrabold text-slate-900 text-sm">
                    <BookOpen className="w-4 h-4 text-[#DE1D3A]" />
                    <span>Table of Contents</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 font-mono">
                    {Math.round(readingProgress)}% read
                  </span>
                </div>

                <nav className="mt-3.5 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
                  <ul className="space-y-1 text-xs font-medium">
                    {tableOfContents.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`flex items-center py-1.5 px-3 rounded-lg transition-all ${
                              isActive
                                ? 'bg-[#DE1D3A] text-white font-semibold shadow-xs'
                                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate">{item.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              {/* Direct Engineering Assistance Card */}
              <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white rounded-2xl p-5 shadow-md border border-slate-800 text-left">
                <div className="flex items-center gap-2 text-[#ff6b81] font-bold text-xs uppercase tracking-wider mb-1">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Expert Kitchen Planning</span>
                </div>
                <h3 className="text-base font-extrabold text-white">Need Customized Equipment?</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Cobolt engineers manufacture custom SS 304 cooking ranges, tables, and exhaust hoods tailored to your restaurant layout.
                </p>

                <div className="mt-4 space-y-2">
                  <a
                    href="tel:+919061782023"
                    className="w-full flex items-center justify-center gap-2 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-xs font-semibold py-2.5 px-3 rounded-lg transition-colors shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call +91 9061782023</span>
                  </a>
                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium py-2 px-3 rounded-lg border border-slate-700 transition-colors"
                  >
                    <span>Request Free Kitchen Layout</span>
                  </Link>
                </div>
              </div>

              {/* Quick Product Category Shortcuts */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2.5">
                <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Product Categories</p>
                <div className="flex flex-col gap-1 text-xs">
                  <Link
                    href="/products/category/cooking-equipments"
                    className="py-1 px-2 rounded hover:bg-slate-50 text-slate-700 hover:text-[#DE1D3A] flex items-center justify-between transition-colors"
                  >
                    <span>Commercial Cooking Equipment</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                  <Link
                    href="/products/category/baking-equipments"
                    className="py-1 px-2 rounded hover:bg-slate-50 text-slate-700 hover:text-[#DE1D3A] flex items-center justify-between transition-colors"
                  >
                    <span>Baking Ovens &amp; Mixers</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                  <Link
                    href="/products/category/food-preparation-machines"
                    className="py-1 px-2 rounded hover:bg-slate-50 text-slate-700 hover:text-[#DE1D3A] flex items-center justify-between transition-colors"
                  >
                    <span>Food Preparation Machines</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                  <Link
                    href="/products/category/refrigeration-items"
                    className="py-1 px-2 rounded hover:bg-slate-50 text-slate-700 hover:text-[#DE1D3A] flex items-center justify-between transition-colors"
                  >
                    <span>Refrigeration &amp; Freezers</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                  <Link
                    href="/products/category/stainless-steel-fabrications"
                    className="py-1 px-2 rounded hover:bg-slate-50 text-slate-700 hover:text-[#DE1D3A] flex items-center justify-between transition-colors"
                  >
                    <span>SS Fabrication &amp; Tables</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </Link>
                </div>
              </div>

            </aside>

            {/* ===================================================================
                MAIN ARTICLE EDITORIAL BODY (Col 5-12)
                =================================================================== */}
            <article className="lg:col-span-8 space-y-16 text-slate-800 leading-relaxed font-sans text-left">

              {/* -------------------------------------------------------------
                  SECTION 1: WHAT IS COMMERCIAL KITCHEN EQUIPMENT
                  ------------------------------------------------------------- */}
              <section id="what-is-commercial-kitchen-equipment" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 01
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    What Is Commercial Kitchen Equipment and Why Does the Right Choice Matter?
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Commercial kitchen equipment refers to professional-grade appliances and tools designed for frequent, high-volume food preparation in restaurants, hotels, cafés, and other food businesses. Unlike domestic kitchen appliances, commercial equipment is built to handle heavier workloads, larger quantities, and continuous kitchen operations. Choosing the right equipment helps improve cooking efficiency, maintain food quality, and control operating costs.
                </p>

                {/* Visual Comparison: Commercial vs Domestic */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-[#DE1D3A]" />
                    Commercial Kitchen Equipment vs Domestic Kitchen Appliances
                  </h3>
                  <p className="text-sm text-slate-700">
                    Domestic appliances are designed for everyday household cooking, while commercial equipment is made for demanding professional kitchens. Commercial models generally offer higher capacity, more durable construction, and features suited to frequent use.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#DE1D3A] flex items-center gap-1.5">
                        <Award className="w-4 h-4" />
                        Commercial Equipment
                      </span>
                      <ul className="text-xs text-slate-600 space-y-1.5">
                        <li className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>Built with heavy-gauge SS304/SS202 for 12–16h daily duty cycles</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>Higher thermal capacity, quick temperature recovery, heavy motors</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>Passes FSSAI and municipal health/fire inspections</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                        Domestic Appliances
                      </span>
                      <ul className="text-xs text-slate-600 space-y-1.5">
                        <li className="flex items-start gap-1.5">
                          <span className="text-slate-400 font-bold">•</span>
                          <span>Designed for 1–2 hours of intermittent residential cooking</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-slate-400 font-bold">•</span>
                          <span>Plastic housings &amp; light coils burn out under peak restaurant loads</span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-slate-400 font-bold">•</span>
                          <span>Fails commercial hygiene audits and voids home warranties in commercial sites</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 4 Performance Pillars */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    The right equipment can improve kitchen performance in several ways:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/50 transition-colors shadow-2xs">
                      <div className="flex items-center gap-2.5 font-bold text-slate-900 text-sm mb-1.5">
                        <Clock className="w-4 h-4 text-[#DE1D3A]" />
                        <span>Faster Food Preparation</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Suitable cooking and preparation equipment helps kitchen staff handle multiple orders efficiently.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/50 transition-colors shadow-2xs">
                      <div className="flex items-center gap-2.5 font-bold text-slate-900 text-sm mb-1.5">
                        <Award className="w-4 h-4 text-[#DE1D3A]" />
                        <span>Consistent Food Quality</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Reliable temperature control and cooking performance help maintain consistent results across every batch.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/50 transition-colors shadow-2xs">
                      <div className="flex items-center gap-2.5 font-bold text-slate-900 text-sm mb-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#DE1D3A]" />
                        <span>Better Hygiene</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Easy-to-clean surfaces and food-safe materials support proper kitchen sanitation and FSSAI standards.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#DE1D3A]/50 transition-colors shadow-2xs">
                      <div className="flex items-center gap-2.5 font-bold text-slate-900 text-sm mb-1.5">
                        <TrendingDown className="w-4 h-4 text-[#DE1D3A]" />
                        <span>Lower Long-Term Costs</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-normal">
                        Durable, appropriately sized equipment can reduce unnecessary repairs, energy waste, and replacement expenses.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-l-4 border-slate-900 rounded-r-xl text-xs sm:text-sm text-slate-700 italic">
                  Selecting equipment based on actual kitchen requirements helps restaurants maintain smooth operations without overspending on unnecessary capacity or features.
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 2: FACTORS TO CHECK BEFORE BUYING
                  ------------------------------------------------------------- */}
              <section id="buying-factors-checklist" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 02
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    What Factors Should You Check Before Buying Commercial Kitchen Equipment?
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Before buying commercial kitchen equipment in India, evaluate how well each machine fits your kitchen&apos;s daily operations. The right choice should support your menu, handle busy service hours, fit the available space, and remain affordable to operate and maintain.
                </p>

                <p className="text-sm font-bold text-slate-900">
                  Use this checklist to compare equipment before making a purchase:
                </p>

                {/* Table 1: Buying Factor Checklist */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white font-semibold">
                        <th className="py-3.5 px-4 border-b border-slate-800 w-1/4">Buying Factor</th>
                        <th className="py-3.5 px-4 border-b border-slate-800 w-2/5">What to Check</th>
                        <th className="py-3.5 px-4 border-b border-slate-800 w-1/3">Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Menu &amp; Kitchen Needs</td>
                        <td className="py-3.5 px-4">Identify the dishes you prepare and the equipment required for each cooking process.</td>
                        <td className="py-3.5 px-4 text-slate-600">Helps avoid buying unnecessary machines or missing essential equipment.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Capacity &amp; Peak-Hour Output</td>
                        <td className="py-3.5 px-4">Check how many portions or batches the equipment can produce during your busiest hours.</td>
                        <td className="py-3.5 px-4 text-slate-600">Prevents delays and reduces the risk of overloading equipment.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Space &amp; Physical Fit</td>
                        <td className="py-3.5 px-4">Measure doorways, lifts, ceiling height, installation space, and required ventilation clearances.</td>
                        <td className="py-3.5 px-4 text-slate-600">Ensures equipment can be delivered, installed, operated, and serviced safely.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Material &amp; Build Quality</td>
                        <td className="py-3.5 px-4">Compare SS304 and SS202 stainless steel, sheet thickness, welding quality, and surface finishing.</td>
                        <td className="py-3.5 px-4 text-slate-600">Helps assess durability, corrosion resistance, and suitability for the intended use.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Power, Gas &amp; Water Requirements</td>
                        <td className="py-3.5 px-4">Confirm single-phase or three-phase electricity, voltage, gas type, water supply, and drainage needs.</td>
                        <td className="py-3.5 px-4 text-slate-600">Prevents installation problems and ensures compatibility with available utilities.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Operating Costs</td>
                        <td className="py-3.5 px-4">Estimate electricity, gas, water, labour, servicing, and replacement-part expenses.</td>
                        <td className="py-3.5 px-4 text-slate-600">Helps calculate the equipment&apos;s long-term ownership cost beyond its purchase price.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Cleaning &amp; Maintenance</td>
                        <td className="py-3.5 px-4">Look for accessible components, smooth surfaces, removable parts, and simple cleaning procedures.</td>
                        <td className="py-3.5 px-4 text-slate-600">Reduces daily cleaning effort and supports food hygiene.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Warranty &amp; After-Sales Support</td>
                        <td className="py-3.5 px-4">Confirm warranty coverage, installation assistance, service availability, and spare-part support.</td>
                        <td className="py-3.5 px-4 text-slate-600">Helps reduce downtime when repairs or technical assistance are needed.</td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">Supplier Credibility</td>
                        <td className="py-3.5 px-4">Check GST invoices, verified customer reviews, business registration details, and showroom or service addresses.</td>
                        <td className="py-3.5 px-4 text-slate-600">Helps assess supplier reliability and provides documentation for future support.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Subtopic: Total Ownership Cost */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#DE1D3A]" />
                    Why Total Ownership Cost Matters
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <span className="w-6 h-6 rounded-full bg-red-100 text-[#DE1D3A] font-bold text-xs flex items-center justify-center mb-2">1</span>
                      <p className="font-bold text-slate-900 mb-1">Purchase Price ≠ Real Value</p>
                      <p className="text-slate-600">
                        The lowest purchase price does not always mean the best value. Equipment that consumes more energy, requires frequent repairs, or takes longer to clean may cost more over time.
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <span className="w-6 h-6 rounded-full bg-red-100 text-[#DE1D3A] font-bold text-xs flex items-center justify-center mb-2">2</span>
                      <p className="font-bold text-slate-900 mb-1">Compare Lifetime Expenses</p>
                      <p className="text-slate-600">
                        Compare the initial price with expected operating expenses, maintenance requirements, and useful service life. This gives you a clearer picture of the equipment&apos;s long-term value.
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <span className="w-6 h-6 rounded-full bg-red-100 text-[#DE1D3A] font-bold text-xs flex items-center justify-center mb-2">3</span>
                      <p className="font-bold text-slate-900 mb-1">Demand Written Specs</p>
                      <p className="text-slate-600">
                        Before placing an order, request the technical specifications, installation requirements, and warranty terms in writing. This helps you make an informed buying decision and avoid unexpected costs.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 3: EQUIPMENT LIST BY KITCHEN ZONE
                  ------------------------------------------------------------- */}
              <section id="equipment-by-kitchen-zone" className="scroll-mt-24 space-y-8">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 03
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    Commercial Kitchen Equipment List by Kitchen Zone
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  A commercial kitchen requires different types of equipment for food preparation, cooking, refrigeration, storage, serving, and cleaning. Organizing commercial kitchen equipment by workflow helps improve operational efficiency, maximize available space, and maintain food safety. The following equipment categories cover the essential requirements for restaurants, hotels, cafés, bakeries, cloud kitchens, and catering businesses.
                </p>

                {/* Zone 1: Cooking Equipment */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Flame className="w-5 h-5 text-[#DE1D3A]" />
                      Cooking Equipment (ranges, tandoors, fryers, griddles, combi ovens, bain-marie)
                    </h3>
                    <Link
                      href="/products/category/cooking-equipments"
                      className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore Cooking Line</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Commercial cooking equipment is essential for preparing food efficiently and consistently. The right equipment depends on the restaurant&apos;s menu, cooking methods, and daily production requirements.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2">
                    <div className="md:col-span-5 relative h-48 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <Image
                        src="/category/cooking.png"
                        alt="Commercial Cooking Equipment and Gas Ranges manufactured by Cobolt Machineries India"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="md:col-span-7 space-y-2 text-xs sm:text-sm text-slate-700">
                      <p className="font-bold text-slate-900">Common cooking equipment includes:</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li><strong>Commercial Cooking Ranges:</strong> Used for boiling, frying, sautéing, and preparing multiple dishes.</li>
                        <li><strong>Tandoor Ovens:</strong> Suitable for preparing naan, roti, kebabs, and other tandoor dishes.</li>
                        <li><strong>Deep Fryers:</strong> Used for fried chicken, French fries, and snacks.</li>
                        <li><strong>Griddles:</strong> Ideal for preparing dosas, burgers, sandwiches, and grilled foods.</li>
                        <li><strong>Combi Ovens:</strong> Combine steam and convection cooking for baking, roasting, and steaming.</li>
                        <li><strong>Bain-Marie Units:</strong> Maintain prepared food at suitable hot-holding temperatures.</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    Choosing equipment with the right capacity and energy efficiency helps kitchens manage peak-hour demand and maintain consistent food quality.
                  </p>
                </div>

                {/* Zone 2: Refrigeration & Cold Storage */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Snowflake className="w-5 h-5 text-sky-600" />
                      Refrigeration &amp; Cold Storage
                    </h3>
                    <Link
                      href="/products/category/refrigeration-items"
                      className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore Cold Storage</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Commercial refrigeration equipment helps preserve ingredient freshness, maintain safe storage temperatures, and reduce food spoilage. Proper cold storage is important for restaurants handling perishable ingredients.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p className="font-bold text-slate-900">Essential refrigeration equipment includes:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-slate-600">
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Reach-in Refrigerators:</strong> Provide convenient storage for frequently used ingredients.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Walk-in Cold Rooms:</strong> Suitable for bulk storage in large commercial kitchens.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Undercounter Refrigerators:</strong> Save space and provide easy access to ingredients.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Deep Freezers:</strong> Used for storing frozen meat, seafood, vegetables, and other products.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Refrigerated Prep Tables:</strong> Combine chilled ingredient storage with food preparation space.</span>
                      </li>
                    </ul>
                  </div>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    When selecting refrigeration equipment, consider storage capacity, temperature control, energy efficiency, and available kitchen space.
                  </p>
                </div>

                {/* Zone 3: Food Preparation Equipment */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <ChefHat className="w-5 h-5 text-amber-600" />
                      Food Preparation Equipment
                    </h3>
                    <Link
                      href="/products/category/food-preparation-machines"
                      className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore Prep Machines</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Commercial food preparation equipment helps kitchen staff complete cutting, mixing, kneading, and ingredient preparation tasks efficiently. These machines reduce manual work and improve consistency during food production.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2">
                    <div className="md:col-span-5 relative h-48 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <Image
                        src="/category/food.png"
                        alt="Commercial Food Preparation Machines and Mixers manufactured by Cobolt Machineries"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="md:col-span-7 space-y-2 text-xs sm:text-sm text-slate-700">
                      <p className="font-bold text-slate-900">Common food preparation equipment includes:</p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li><strong>Stainless Steel Preparation Tables:</strong> Provide hygienic surfaces for preparing ingredients.</li>
                        <li><strong>Commercial Mixers:</strong> Used for mixing dough, batter, creams, and sauces.</li>
                        <li><strong>Vegetable Cutters:</strong> Help slice, chop, and prepare vegetables quickly.</li>
                        <li><strong>Dough Kneaders:</strong> Suitable for bakeries, restaurants, and commercial dough preparation.</li>
                        <li><strong>Food Processors:</strong> Used for chopping, blending, and mixing ingredients.</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    Selecting equipment according to daily preparation volume helps improve kitchen productivity and reduce preparation time.
                  </p>
                </div>

                {/* Zone 4: Storage Racks, Shelving & Trolleys */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-indigo-600" />
                      Storage Racks, Shelving &amp; Trolleys
                    </h3>
                    <Link
                      href="/products/category/stainless-steel-fabrications"
                      className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Explore SS Fabrication</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <p className="text-sm text-slate-700">
                    Proper kitchen storage equipment helps organize ingredients, utensils, and supplies while keeping work areas clean and accessible. Durable stainless steel storage solutions are commonly preferred in commercial kitchens because they are easy to clean and maintain.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Stainless Steel Storage Racks:</strong> Used for organizing kitchen utensils and supplies.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Wall-Mounted Shelves:</strong> Help maximize vertical storage space.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Heavy-Duty Shelving Units:</strong> Suitable for storing bulk ingredients and equipment.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Stainless Steel Trolleys:</strong> Used for transporting food, utensils, and ingredients between sections.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Ingredient Storage Bins:</strong> Keep dry ingredients organized and protected.</span>
                    </li>
                  </ul>
                </div>

                {/* Zone 5: Serving & Display Counters */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-rose-600" />
                    Serving &amp; Display Counters
                  </h3>
                  <p className="text-sm text-slate-700">
                    Serving and display counters bridge kitchen production with customer service, maintaining food at safe hot or cold temperatures while presenting items attractively.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Bain-Marie Counters:</strong> Maintain hot cooked items for buffets and service lines.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Refrigerated Display Cases:</strong> Display cakes, desserts, salads, and beverages cleanly.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Heated Food Warmers:</strong> Keep fried items and snacks warm and crisp for fast turnover.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Pick-Up Pass Counters:</strong> SS staging benches with heat lamps for plating hand-off.</span>
                    </li>
                  </ul>
                </div>

                {/* Zone 6: Dishwashing & Sanitation Equipment */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-teal-600" />
                    Dishwashing &amp; Sanitation Equipment
                  </h3>
                  <p className="text-sm text-slate-700">
                    Commercial dishwashing and sanitation equipment helps maintain kitchen hygiene and supports efficient cleaning during daily operations.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p className="font-bold text-slate-900">Essential equipment includes:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Commercial Dishwashers:</strong> Clean large quantities of plates, glasses, and utensils.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Stainless Steel Washing Sinks:</strong> Used for washing cookware and kitchen utensils.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Pre-Rinse Spray Units:</strong> Remove food residue before dishwashing.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Dish Drying Racks:</strong> Provide organized storage for clean utensils.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Handwashing Stations:</strong> Support proper hand hygiene among kitchen staff.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Waste Collection Bins:</strong> Help manage kitchen waste and maintain cleanliness.</span>
                      </li>
                    </ul>
                  </div>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    A properly organized washing area reduces cross-contamination risks and supports food safety practices.
                  </p>
                </div>

                {/* Zone 7: Ventilation & Safety Equipment */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-red-600" />
                    Ventilation &amp; Safety Equipment
                  </h3>
                  <p className="text-sm text-slate-700">
                    Commercial kitchen ventilation and safety equipment helps manage heat, smoke, grease, and cooking fumes while maintaining a safer working environment.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p className="font-bold text-slate-900">Important equipment includes:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Commercial Exhaust Hoods:</strong> Capture smoke, grease-laden vapours, and cooking fumes.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Exhaust Fans:</strong> Remove hot and contaminated air from cooking areas.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Ventilation Ducts:</strong> Direct extracted air outside the kitchen.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Fire Suppression Systems:</strong> Provide automatic fire protection for applicable cooking equipment.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Gas-Leak Detectors:</strong> Help identify potential LPG or natural gas leaks.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Fire Extinguishers:</strong> Provide emergency fire protection when appropriately selected and maintained.</span>
                      </li>
                    </ul>
                  </div>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    Ventilation and fire safety systems should be planned according to kitchen size, cooking equipment, and applicable safety regulations.
                  </p>
                </div>

                {/* Zone 8: Smallwares & Essential Utensils */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-slate-600" />
                    Smallwares &amp; Essential Utensils
                  </h3>
                  <p className="text-sm text-slate-700">
                    Smallwares and kitchen utensils support everyday cooking, food preparation, portioning, and serving tasks. Although smaller than commercial kitchen machines, they are equally important for smooth kitchen operations.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p className="font-bold text-slate-900">Essential smallwares include:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <li>• <strong>Commercial Pots and Pans:</strong> Used for boiling, frying, and cooking.</li>
                      <li>• <strong>Chef Knives and Cutting Boards:</strong> Support efficient ingredient preparation.</li>
                      <li>• <strong>Mixing Bowls:</strong> Used for mixing ingredients and preparing recipes.</li>
                      <li>• <strong>Measuring Cups and Spoons:</strong> Help maintain accurate ingredient measurements.</li>
                      <li>• <strong>Food Storage Containers:</strong> Keep ingredients and prepared food organized.</li>
                      <li>• <strong>Ladles, Spatulas, and Tongs:</strong> Used for cooking and serving.</li>
                      <li>• <strong>Digital Weighing Scales:</strong> Support accurate portion control.</li>
                      <li>• <strong>Food Thermometers:</strong> Help monitor cooking and food-holding temperatures.</li>
                    </ul>
                  </div>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    Selecting durable, food-safe utensils helps maintain hygiene, consistency, and efficiency in commercial kitchen operations.
                  </p>
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 4: CHECKLIST BY BUSINESS TYPE
                  ------------------------------------------------------------- */}
              <section id="checklist-by-business-type" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 04
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    Restaurant Kitchen Equipment Checklist by Business Type
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  The commercial kitchen equipment required for a food business depends on its menu, service style, kitchen size, and daily production capacity. A café, cloud kitchen, fast-food outlet, and large hotel kitchen have different equipment requirements. Choosing equipment based on the business type helps reduce unnecessary investment, improve kitchen workflow, and maintain consistent food quality.
                </p>

                {/* Interactive Business Type Tabs */}
                <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200">
                  {[
                    { id: 'multi-cuisine', label: 'Multi-Cuisine', icon: Building2 },
                    { id: 'cafe-bakery', label: 'Café & Bakery', icon: ChefHat },
                    { id: 'cloud-kitchen', label: 'Cloud Kitchen', icon: Layers },
                    { id: 'qsr-fastfood', label: 'Fast Food / QSR', icon: Flame },
                    { id: 'hotel-canteen', label: 'Hotel & Canteen', icon: Utensils },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeBusinessType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveBusinessType(tab.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#DE1D3A] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content Display */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  {activeBusinessType === 'multi-cuisine' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-[#DE1D3A]" />
                        <h3 className="text-lg font-bold text-slate-900">Multi-Cuisine Restaurant Checklist</h3>
                      </div>
                      <p className="text-sm text-slate-700">
                        A multi-cuisine restaurant requires versatile commercial kitchen equipment to prepare different types of dishes, including Indian, Chinese, Continental, and Arabian cuisine. The kitchen should support multiple cooking methods while maintaining efficient food preparation and service.
                      </p>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
                        <p className="font-bold text-slate-900">Essential equipment checklist:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                          <li>• <strong>Commercial Gas Ranges:</strong> For curries, sauces, and everyday dishes.</li>
                          <li>• <strong>Chinese Cooking Ranges:</strong> Suitable for high-heat wok cooking.</li>
                          <li>• <strong>Deep Fryers:</strong> For fried chicken, French fries, and appetizers.</li>
                          <li>• <strong>Griddles and Hot Plates:</strong> For grilling and preparing various dishes.</li>
                          <li>• <strong>Tandoor Ovens:</strong> For naan, roti, tikka, and kebabs.</li>
                          <li>• <strong>Commercial Refrigerators &amp; Freezers:</strong> For fresh and frozen inventory.</li>
                          <li>• <strong>Stainless Steel Preparation Tables:</strong> For hygienic food prep.</li>
                          <li>• <strong>Exhaust Hoods &amp; Ventilation:</strong> For removing fumes and heat.</li>
                        </ul>
                      </div>
                      <p className="text-xs text-slate-500 italic">
                        Multi-cuisine restaurants should prioritize equipment that supports menu variety, simultaneous cooking, and peak-hour order management.
                      </p>
                    </div>
                  )}

                  {activeBusinessType === 'cafe-bakery' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <ChefHat className="w-5 h-5 text-[#DE1D3A]" />
                          <h3 className="text-lg font-bold text-slate-900">Café &amp; Bakery Checklist</h3>
                        </div>
                        <Link
                          href="/products/category/baking-equipments"
                          className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                        >
                          <span>Explore Bakery Machines</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                      <p className="text-sm text-slate-700">
                        Cafés and bakeries require specialized equipment for baking, beverage preparation, food storage, and product display. Equipment selection depends on whether the business focuses on coffee, desserts, bread, pastries, or light meals.
                      </p>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
                        <p className="font-bold text-slate-900">Essential equipment checklist:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                          <li>• <strong>Commercial Baking Ovens:</strong> For cakes, cookies, pastries, and bread.</li>
                          <li>• <strong>Planetary Mixers:</strong> For preparing cake batters, creams, and dough.</li>
                          <li>• <strong>Dough Kneaders:</strong> For bread and other bakery products.</li>
                          <li>• <strong>Dough Proofers:</strong> For controlled fermentation of yeast dough.</li>
                          <li>• <strong>Espresso Machines &amp; Grinders:</strong> For coffee beverages.</li>
                          <li>• <strong>Refrigerators &amp; Freezers:</strong> For dairy, cream, and frozen dough.</li>
                          <li>• <strong>Refrigerated Display Counters:</strong> For displaying cakes and desserts.</li>
                          <li>• <strong>Stainless Steel Work Tables:</strong> For dough prep and decorating.</li>
                        </ul>
                      </div>
                      <p className="text-xs text-slate-500 italic">
                        Cafés and bakeries should choose equipment based on their product range, batch size, display requirements, and expected customer demand.
                      </p>
                    </div>
                  )}

                  {activeBusinessType === 'cloud-kitchen' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Layers className="w-5 h-5 text-[#DE1D3A]" />
                        <h3 className="text-lg font-bold text-slate-900">Cloud Kitchen Checklist</h3>
                      </div>
                      <p className="text-sm text-slate-700">
                        A cloud kitchen operates primarily through online orders and delivery services, making efficient food preparation, packaging, and order handling essential. Unlike dine-in restaurants, cloud kitchens generally require less customer-facing equipment.
                      </p>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
                        <p className="font-bold text-slate-900">Essential equipment checklist:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                          <li>• <strong>Commercial Cooking Ranges:</strong> For preparing menu items efficiently.</li>
                          <li>• <strong>Deep Fryers and Griddles:</strong> For fried and grilled food items.</li>
                          <li>• <strong>Commercial Refrigerators:</strong> For storing ingredients and prepared items.</li>
                          <li>• <strong>Stainless Steel Preparation Tables:</strong> For ingredient prep and assembly.</li>
                          <li>• <strong>Food Processors and Mixers:</strong> For reducing prep time.</li>
                          <li>• <strong>Storage Racks and Shelves:</strong> For ingredients and packaging boxes.</li>
                          <li>• <strong>Food Packaging Stations:</strong> For assembling and sealing delivery bags.</li>
                          <li>• <strong>Exhaust Hoods:</strong> For maintaining proper kitchen ventilation.</li>
                        </ul>
                      </div>
                      <p className="text-xs text-slate-500 italic">
                        Cloud kitchens should focus on compact, multipurpose equipment that supports fast preparation, efficient space utilization, and consistent order quality.
                      </p>
                    </div>
                  )}

                  {activeBusinessType === 'qsr-fastfood' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Flame className="w-5 h-5 text-[#DE1D3A]" />
                        <h3 className="text-lg font-bold text-slate-900">Fast Food / QSR Checklist</h3>
                      </div>
                      <p className="text-sm text-slate-700">
                        Quick Service Restaurants (QSRs) require commercial kitchen equipment designed for speed, consistency, and high-volume food preparation. Equipment should help staff prepare standardized menu items quickly during busy service hours.
                      </p>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
                        <p className="font-bold text-slate-900">Essential equipment checklist:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                          <li>• <strong>Commercial Deep Fryers:</strong> For fried chicken, French fries, and snacks.</li>
                          <li>• <strong>Flat-Top Griddles:</strong> For burgers, sandwiches, and grilled foods.</li>
                          <li>• <strong>Contact Grills:</strong> For toasting sandwiches and grilling wraps.</li>
                          <li>• <strong>Commercial Refrigerators &amp; Freezers:</strong> For patties and inventory.</li>
                          <li>• <strong>Food Preparation Counters:</strong> For assembling burgers and wraps.</li>
                          <li>• <strong>Hot Holding Cabinets:</strong> For maintaining safe temperatures of cooked food.</li>
                          <li>• <strong>Stainless Steel Storage Racks:</strong> For organizing kitchen supplies.</li>
                          <li>• <strong>Exhaust Hoods &amp; Ventilation:</strong> For controlling smoke and oil vapours.</li>
                        </ul>
                      </div>
                      <p className="text-xs text-slate-500 italic">
                        Fast-food outlets should prioritize equipment with reliable temperature control, easy cleaning, and sufficient capacity to handle peak-hour orders.
                      </p>
                    </div>
                  )}

                  {activeBusinessType === 'hotel-canteen' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Utensils className="w-5 h-5 text-[#DE1D3A]" />
                        <h3 className="text-lg font-bold text-slate-900">Hotel, Canteen &amp; Large Commercial Kitchen</h3>
                      </div>
                      <p className="text-sm text-slate-700">
                        Hotel kitchens, industrial canteens, and institutional mess facilities require high-capacity cooking equipment engineered to produce hundreds or thousands of meals daily with maximum reliability.
                      </p>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
                        <p className="font-bold text-slate-900">Essential equipment checklist:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                          <li>• <strong>Bulk Cooking Cauldrons / Tilting Pans:</strong> For rice, dal, and gravies.</li>
                          <li>• <strong>High-Capacity Combi Ovens:</strong> 10 to 20 GN trays for multi-dish steaming.</li>
                          <li>• <strong>Walk-in Cold Storage Rooms:</strong> Chilled &amp; freezer cold rooms for bulk stock.</li>
                          <li>• <strong>Conveyor &amp; Hood Dishwashers:</strong> Washing 60–120 racks per hour.</li>
                          <li>• <strong>Bain-Marie Buffet Counters:</strong> Extended multi-well hot holding counters.</li>
                          <li>• <strong>Heavy SS304 Sinks &amp; Workstations:</strong> Continuous fabricated stainless lines.</li>
                          <li>• <strong>Industrial Exhaust &amp; Scrubber Systems:</strong> High-CFM centralized ducting.</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 5: PRICE & SPECIFICATION COMPARISON TABLE
                  ------------------------------------------------------------- */}
              <section id="equipment-comparison-table" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 05
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    Commercial Kitchen Equipment Comparison Table
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Choosing the right commercial kitchen equipment requires comparing capacity, price, stainless steel quality, power requirements, and suitability for different food businesses. The table below provides an overview of commonly used commercial kitchen equipment in India to help restaurant owners, hotel operators, and food entrepreneurs plan their kitchen investments.
                </p>

                {/* Table Control Bar: Search & Category Filter */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
                    {['All', 'Cooking', 'Refrigeration', 'Food Prep', 'Bakery & Ovens', 'Fabrication', 'Sanitation', 'Ventilation'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setTableFilter(cat)}
                        className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-colors cursor-pointer ${
                          tableFilter === cat
                            ? 'bg-[#DE1D3A] text-white shadow-2xs'
                            : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <input
                      type="text"
                      placeholder="Search equipment..."
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-white text-xs text-slate-900 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#DE1D3A]"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    {tableSearch && (
                      <button
                        type="button"
                        onClick={() => setTableSearch('')}
                        className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Table 2: 13 Items Comparison */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white font-semibold">
                        <th className="py-3.5 px-3.5 border-b border-slate-800">Equipment Type</th>
                        <th className="py-3.5 px-3.5 border-b border-slate-800">Typical Capacity Range</th>
                        <th className="py-3.5 px-3.5 border-b border-slate-800 text-[#ff8093]">Indicative Price Range</th>
                        <th className="py-3.5 px-3.5 border-b border-slate-800">SS Grade</th>
                        <th className="py-3.5 px-3.5 border-b border-slate-800">Power Requirement</th>
                        <th className="py-3.5 px-3.5 border-b border-slate-800">Best for Business Type</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredComparisonTable.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-slate-500 text-xs">
                            No equipment found matching &quot;{tableSearch}&quot;.
                          </td>
                        </tr>
                      ) : (
                        filteredComparisonTable.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50 transition-colors">
                            <td className="py-3.5 px-3.5 font-bold text-slate-900 whitespace-nowrap">
                              {item.type}
                            </td>
                            <td className="py-3.5 px-3.5">{item.capacity}</td>
                            <td className="py-3.5 px-3.5 font-extrabold text-[#DE1D3A] whitespace-nowrap">
                              {item.price}
                            </td>
                            <td className="py-3.5 px-3.5">
                              <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                                {item.grade}
                              </span>
                            </td>
                            <td className="py-3.5 px-3.5">{item.power}</td>
                            <td className="py-3.5 px-3.5 text-slate-600">{item.bestFor}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-slate-500 italic">
                  *Note: Prices are approximate planning estimates for the Indian market, not verified supplier quotations. Actual prices, specifications, stainless steel grades, and power requirements vary by manufacturer and model. GST, delivery, and installation may be additional.
                </p>

                {/* Subtopic: What to Consider When Comparing */}
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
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

              {/* -------------------------------------------------------------
                  SECTION 6: BUDGETING, ROI & CONTINGENCY
                  ------------------------------------------------------------- */}
              <section id="budgeting-and-roi" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 06
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    How Much Should You Budget for Commercial Kitchen Equipment in India?
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  The budget for commercial kitchen equipment in India depends on the type of food business, kitchen size, menu requirements, and daily production capacity. A small café or cloud kitchen may require fewer machines, while a multi-cuisine restaurant or hotel kitchen needs a larger investment in cooking, refrigeration, preparation, and storage equipment.
                </p>

                {/* 3-Tier Budgeting Strategy */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#DE1D3A]" />
                    Essentials-First Budgeting Approach
                  </h3>
                  <p className="text-sm text-slate-700">
                    An essentials-first budgeting approach helps restaurant owners invest in the most important commercial kitchen equipment before purchasing additional machines. This strategy reduces unnecessary startup expenses and ensures the kitchen has the equipment required for daily food preparation and service.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                    <div className="p-4 rounded-xl border-2 border-red-100 bg-red-50/30 space-y-1.5">
                      <span className="text-xs font-extrabold text-[#DE1D3A] uppercase tracking-wider block">Priority Tier 01</span>
                      <h4 className="text-sm font-bold text-slate-900">Essential Equipment</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Commercial cooking ranges, refrigerators, freezers, stainless steel preparation tables, washing sinks, and ventilation systems necessary for daily operations.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border-2 border-amber-100 bg-amber-50/30 space-y-1.5">
                      <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider block">Priority Tier 02</span>
                      <h4 className="text-sm font-bold text-slate-900">Operational Equipment</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Mixers, food processors, storage racks, serving counters, and equipment that improves kitchen productivity and workflow.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border-2 border-emerald-100 bg-emerald-50/30 space-y-1.5">
                      <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-wider block">Priority Tier 03</span>
                      <h4 className="text-sm font-bold text-slate-900">Expansion Equipment</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Specialized ovens, automated machines, and additional cooking equipment that can be purchased as business demand increases.
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 italic border-t border-slate-100 pt-3">
                    Before purchasing, evaluate the menu, expected daily orders, kitchen space, equipment capacity, and energy requirements. Compare quotations from multiple commercial kitchen equipment suppliers to identify suitable options.
                  </p>
                </div>

                {/* ROI Calculation & Worked Example Card */}
                <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-6 sm:p-7 shadow-md space-y-5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-[#ff6b81]" />
                      <h3 className="text-lg font-bold text-white">Calculating ROI and Payback Period on Equipment</h3>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">Worked Example</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Return on Investment (ROI) helps restaurant owners understand the financial benefits of purchasing commercial kitchen equipment. Equipment that reduces labour time, improves productivity, or lowers operating expenses can provide measurable long-term savings.
                  </p>

                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80 text-xs sm:text-sm font-mono text-emerald-400">
                    Monthly Labour Savings = Daily Hours Saved × Labour Cost per Hour × Working Days per Month
                  </div>

                  {/* Worked Example Box */}
                  <div className="bg-white text-slate-900 rounded-xl p-5 space-y-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#DE1D3A]">
                      Case Study: Commercial Vegetable Cutting Machine
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Consider a restaurant purchasing a commercial vegetable cutting machine for <strong>₹60,000</strong>.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="text-slate-500 block">Equipment Cost</span>
                        <strong className="text-slate-900 font-extrabold text-sm">₹60,000</strong>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="text-slate-500 block">Daily Hours Saved</span>
                        <strong className="text-slate-900 font-extrabold text-sm">2 hours</strong>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="text-slate-500 block">Labour Cost / Hour</span>
                        <strong className="text-slate-900 font-extrabold text-sm">₹100</strong>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="text-slate-500 block">Working Days / Mo</span>
                        <strong className="text-slate-900 font-extrabold text-sm">26 days</strong>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-slate-800 pt-2 border-t border-slate-200">
                      <p><strong>Step 1: Calculate Monthly Labour Savings</strong>: 2 × ₹100 × 26 = <strong>₹5,200</strong></p>
                      <p><strong>Step 2: Calculate Annual Labour Savings</strong>: ₹5,200 × 12 = <strong>₹62,400</strong></p>
                      <p><strong>Step 3: Calculate Payback Period</strong>: Equipment Investment ÷ Monthly Net Savings = ₹60,000 ÷ ₹5,200 = <strong className="text-[#DE1D3A]">11.5 months</strong></p>
                      <p><strong>Step 4: Calculate First-Year ROI</strong>: [(₹62,400 − ₹60,000) ÷ ₹60,000] × 100 = <strong className="text-emerald-600">4%</strong></p>
                    </div>

                    <p className="text-xs text-slate-600 italic">
                      In this simplified example, the commercial vegetable cutting machine could recover its initial investment in approximately 12 months. Actual ROI depends on electricity consumption, maintenance costs, equipment utilization, and whether the time saved translates into reduced labour expenses or additional productive work.
                    </p>
                  </div>
                </div>

                {/* Contingency Budgeting */}
                <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Contingency Budgeting (10–15% for Installation and Unexpected Costs)
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700">
                    Restaurant owners should reserve an additional <strong>10–15% of their commercial kitchen equipment budget</strong> for installation and unexpected expenses. This helps manage additional costs that may arise during kitchen setup.
                  </p>

                  <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <p className="font-bold text-slate-900">Common additional expenses include:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <li>• Equipment transportation and delivery</li>
                      <li>• Installation and commissioning charges</li>
                      <li>• Electrical wiring and power upgrades</li>
                      <li>• Gas pipeline connections and safety fittings</li>
                      <li>• Exhaust ducting and ventilation adjustments</li>
                      <li>• Plumbing and drainage modifications</li>
                      <li>• Additional stainless steel fabrication work</li>
                    </ul>
                  </div>

                  {/* Worked Example Box */}
                  <div className="bg-white p-4 rounded-xl border border-amber-200 text-xs sm:text-sm text-slate-800 space-y-1.5">
                    <p className="font-bold text-slate-900">Example for a ₹5,00,000 Equipment Budget:</p>
                    <p>• Equipment Budget: <strong>₹5,00,000</strong></p>
                    <p>• 10% Contingency Reserve: <strong>₹50,000</strong></p>
                    <p>• 15% Contingency Reserve: <strong>₹75,000</strong></p>
                    <p className="font-extrabold text-[#DE1D3A] pt-1">
                      Recommended Total Planning Budget: ₹5,50,000–₹5,75,000
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 italic">
                    The contingency reserve is a planning guideline. Major civil work, electrical upgrades, ventilation installations, and fire safety systems may require separate estimates. Planning for additional expenses helps restaurant owners avoid unexpected financial pressure.
                  </p>
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 7: STEP-BY-STEP SETUP GUIDE (10 Steps)
                  ------------------------------------------------------------- */}
              <section id="step-by-step-kitchen-setup" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 07
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    Step-by-Step: How to Set Up Your Restaurant Kitchen Equipment
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Setting up a restaurant kitchen requires careful planning, the right commercial kitchen equipment, and a layout that supports efficient food preparation. Following a structured installation process helps restaurant owners avoid unnecessary expenses, improve kitchen workflow, and maintain food safety standards.
                </p>

                {/* 10 Step Vertical Roadmap Cards */}
                <div className="space-y-4">
                  {[
                    {
                      step: '01',
                      title: 'Finalize Your Restaurant Menu and Concept',
                      desc: 'Start by deciding your restaurant type, menu, and expected daily order volume. A multi-cuisine restaurant, café, cloud kitchen, or fast-food outlet will have different equipment requirements. Identify your main cooking methods, such as frying, grilling, baking, steaming, or refrigeration. This helps you select equipment based on actual kitchen operations rather than purchasing unnecessary machines.',
                    },
                    {
                      step: '02',
                      title: 'Measure Your Kitchen Space and Plan the Layout',
                      desc: 'Measure the available kitchen space, including floor area, ceiling height, entrances, and utility connection points. Divide the kitchen into functional areas for food storage, preparation, cooking, plating, washing, and waste disposal. Arrange equipment to support smooth movement between these sections. A well-planned layout improves productivity and reduces congestion.',
                    },
                    {
                      step: '03',
                      title: 'Confirm Power, Gas, and Water Requirements',
                      desc: 'Before purchasing equipment, check whether your kitchen has the necessary electrical, gas, water, and drainage connections. Verify the voltage, power load, and phase requirements of commercial refrigerators, ovens, mixers, and other electrical equipment. Qualified technicians should verify utility compatibility before installation.',
                    },
                    {
                      step: '04',
                      title: 'Finalize Your Commercial Kitchen Equipment List',
                      desc: 'Prepare a detailed equipment checklist based on your menu, kitchen capacity, and available space. Include specifications such as equipment dimensions, production capacity, stainless steel grade, energy requirements, and cleaning needs. Prioritize essential cooking equipment, refrigeration units, food preparation machines, and stainless steel worktables before investing in optional equipment.',
                    },
                    {
                      step: '05',
                      title: 'Plan Kitchen Ventilation and Safety Systems',
                      desc: 'Commercial kitchens generate heat, smoke, grease, and steam during cooking. Proper ventilation helps maintain a comfortable and safer working environment. Plan suitable exhaust hoods, ducting, fresh-air supply, and ventilation systems according to the cooking equipment installed. Include appropriate fire protection systems, emergency shutoffs, and non-slip flooring.',
                    },
                    {
                      step: '06',
                      title: 'Compare Commercial Kitchen Equipment Suppliers',
                      desc: 'Compare suppliers based on equipment specifications, material quality, warranty coverage, installation assistance, and after-sales support rather than price alone. Check whether the supplier offers equipment customization, spare parts, servicing, and technical assistance. Choosing a reliable commercial kitchen equipment supplier can reduce maintenance problems.',
                    },
                    {
                      step: '07',
                      title: 'Obtain FSSAI Registration or Licence and Local Approvals',
                      desc: 'Before starting restaurant operations in India, obtain the applicable FSSAI registration or licence based on your business eligibility. Check additional requirements such as local trade licences, fire safety approvals, building permissions, and other applicable regulatory clearances. Requirements vary depending on location and size.',
                    },
                    {
                      step: '08',
                      title: 'Install and Test Commercial Kitchen Equipment',
                      desc: 'Install equipment according to manufacturer instructions, approved kitchen layouts, and applicable safety requirements. Ensure cooking ranges, refrigeration systems, ovens, exhaust systems, and food preparation equipment are correctly positioned and connected. Test temperature controls, gas connections, electrical functions, water supply, drainage, and ventilation.',
                    },
                    {
                      step: '09',
                      title: 'Conduct a Trial Kitchen Service',
                      desc: 'Run a trial service using your planned restaurant menu before opening to customers. Test equipment performance, food preparation times, staff movement, storage accessibility, and order handling. Identify workflow delays, equipment capacity limitations, or safety concerns and make necessary adjustments.',
                    },
                    {
                      step: '10',
                      title: 'Train Staff on Equipment Operation and Maintenance',
                      desc: 'Train kitchen employees to operate commercial cooking equipment safely and efficiently. Explain correct operating procedures, daily cleaning routines, temperature monitoring, preventive maintenance, and emergency safety practices. Regular staff training helps improve equipment lifespan, maintain hygiene, and reduce operational interruptions.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#DE1D3A]/40 transition-colors shadow-2xs flex flex-col sm:flex-row items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0">
                        {item.step}
                      </div>
                      <div className="space-y-1.5 text-left">
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-50 border-l-4 border-slate-900 rounded-r-xl text-xs sm:text-sm text-slate-700">
                  <strong>Final Tip:</strong> A successful restaurant kitchen setup depends on choosing equipment that matches your menu, production capacity, available space, and budget. Proper planning, professional installation, and regular maintenance help create an efficient commercial kitchen that supports long-term business growth.
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 8: FSSAI, SAFETY & COMPLIANCE
                  ------------------------------------------------------------- */}
              <section id="fssai-and-safety-compliance" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 08
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    FSSAI, Safety, and Compliance Requirements for Commercial Kitchens in India
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Commercial kitchens in India must follow applicable food safety, equipment safety, and local regulatory requirements to operate legally and safely. Restaurant owners should verify FSSAI registration or licensing, electrical and gas equipment standards, fire protection systems, and municipal approvals before starting operations.
                </p>

                {/* 1. FSSAI Registration */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      FSSAI Registration and Licensing Requirements
                    </h3>
                    <a
                      href="https://foscos.fssai.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>FSSAI FoSCoS Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-slate-700">
                    The Food Safety and Standards Authority of India (FSSAI) regulates food safety standards for food businesses, including restaurants, cafés, cloud kitchens, bakeries, and catering establishments. Restaurant owners must obtain the appropriate FSSAI registration or licence based on their business category, turnover, and applicable eligibility criteria.
                  </p>
                  <p className="text-xs font-bold text-slate-900">Commercial kitchens should also follow relevant food hygiene and sanitation requirements, including:</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <li>• Maintaining clean food preparation and storage areas.</li>
                    <li>• Using food-safe equipment and suitable food-contact surfaces.</li>
                    <li>• Providing proper refrigeration and temperature control.</li>
                    <li>• Preventing cross-contamination between raw and cooked foods.</li>
                    <li>• Maintaining safe water supply, drainage, and waste disposal systems.</li>
                    <li>• Training food handlers in hygiene and safe food handling practices.</li>
                  </ul>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    FSSAI compliance is essential for maintaining food quality, consumer safety, and legal business operations.
                  </p>
                </div>

                {/* 2. BIS/ISI Certification */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      BIS/ISI Certification for Commercial Kitchen Equipment
                    </h3>
                    <a
                      href="https://www.bis.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#DE1D3A] hover:underline flex items-center gap-1"
                    >
                      <span>Bureau of Indian Standards</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-slate-700">
                    The Bureau of Indian Standards (BIS) establishes quality and safety standards for various electrical and gas appliances used in India. When purchasing commercial kitchen equipment, restaurant owners should check whether the product falls under mandatory BIS certification requirements.
                  </p>
                  <ul className="space-y-1 text-xs text-slate-600">
                    <li>• <strong>Electrical equipment:</strong> Check applicable safety standards for commercial ovens, fryers, mixers, refrigerators, and other electrical appliances.</li>
                    <li>• <strong>Gas equipment:</strong> Verify relevant standards and certification requirements for gas burners, cooking ranges, regulators, and related components.</li>
                    <li>• <strong>ISI certification:</strong> Look for a valid ISI mark where BIS certification is mandatory.</li>
                    <li>• <strong>Electrical safety:</strong> Ensure equipment has suitable wiring, earthing, overload protection, and compatible power connections.</li>
                    <li>• <strong>Supplier verification:</strong> Request product specifications, safety documentation, and applicable certification details.</li>
                  </ul>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    Not every commercial kitchen appliance requires an ISI mark. Mandatory certification depends on the product category and applicable Quality Control Orders.
                  </p>
                </div>

                {/* 3. Fire Safety & Municipal */}
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Flame className="w-5 h-5 text-red-600" />
                    Fire Safety and Local Municipal Requirements
                  </h3>
                  <p className="text-sm text-slate-700">
                    Fire safety is an important part of commercial kitchen planning, particularly in restaurants using LPG, high-temperature cooking equipment, and deep fryers. Restaurant owners should install appropriate safety systems and obtain the necessary approvals based on local regulations.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <li>• <strong>Fire protection:</strong> Provide suitable fire extinguishers and any required kitchen fire-suppression systems.</li>
                    <li>• <strong>Ventilation:</strong> Install properly designed exhaust hoods and ducting to remove smoke, heat, and grease.</li>
                    <li>• <strong>Gas safety:</strong> Ensure safe LPG storage, approved gas connections, and accessible emergency shutoff valves.</li>
                    <li>• <strong>Emergency exits:</strong> Maintain clear escape routes and appropriate emergency signage.</li>
                    <li>• <strong>Municipal approvals:</strong> Obtain applicable trade licences, building permissions, and local health approvals.</li>
                    <li>• <strong>Fire NOC:</strong> Check whether a Fire No Objection Certificate is required for the building and restaurant operation.</li>
                  </ul>
                  <p className="text-xs text-slate-500 italic pt-2 border-t border-slate-100">
                    Fire safety and municipal requirements vary by state, local authority, building type, and restaurant capacity. FSSAI licensing does not replace other legally required approvals. Before opening, verify through the FSSAI FoSCoS portal, BIS, and relevant local municipal/fire safety authorities.
                  </p>
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 9: CHOOSING A MANUFACTURER / SUPPLIER
                  ------------------------------------------------------------- */}
              <section id="choose-reliable-manufacturer" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 09
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    How to Choose a Reliable Commercial Kitchen Equipment Manufacturer or Supplier
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Choosing a reliable commercial kitchen equipment manufacturer or supplier is essential for building an efficient and long-lasting restaurant kitchen. A good supplier should offer quality equipment, customization options, transparent pricing, and dependable after-sales support.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      num: '1',
                      title: 'Customization Capability',
                      desc: 'Every commercial kitchen has different space, menu, and operational requirements. Choose a manufacturer that offers customized stainless steel kitchen equipment, worktables, cooking ranges, storage units, and preparation counters. Customization helps businesses maximize available kitchen space, improve workflow, and select equipment that matches their production capacity.',
                    },
                    {
                      num: '2',
                      title: 'After-Sales Service and Spare Parts Availability',
                      desc: 'Reliable after-sales support is important for reducing equipment downtime and maintaining smooth restaurant operations. Check whether the supplier provides installation assistance, maintenance services, technical support, and replacement spare parts. Ask about service response times and the availability of technicians in your location.',
                    },
                    {
                      num: '3',
                      title: 'Clear Warranty Terms in Writing',
                      desc: 'Always request written warranty details before purchasing commercial kitchen equipment. Verify the warranty period, covered components, exclusions, service charges, and repair or replacement conditions. Also confirm whether transportation and technician visit charges are included. Clear warranty terms help avoid unexpected maintenance expenses.',
                    },
                    {
                      num: '4',
                      title: 'Transparent and Itemized Pricing',
                      desc: 'A trustworthy commercial kitchen equipment supplier should provide a detailed quotation with individual equipment prices and specifications, including dimensions, SS grade, power requirements, GST, transportation, and installation charges. Compare total purchase and operating costs rather than selecting based only on the lowest quote.',
                    },
                    {
                      num: '5',
                      title: 'Supplier Credibility and Customer Reviews',
                      desc: 'Before finalizing a supplier, verify their business credentials, valid GST registration, verified customer reviews, previous installation projects, physical showroom or manufacturing facility, and clear contact details. Whenever possible, visit the manufacturing facility to inspect fabrication standards and stainless steel finishing.',
                    },
                  ].map((item) => (
                    <div key={item.num} className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-[#DE1D3A]/10 text-[#DE1D3A] font-bold text-xs flex items-center justify-center shrink-0">
                          {item.num}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-50 border-l-4 border-[#DE1D3A] rounded-r-xl text-xs sm:text-sm text-slate-700">
                  <strong>Final Tip:</strong> The best commercial kitchen equipment supplier is not necessarily the one offering the lowest price. Prioritize equipment quality, customization, reliable service, clear warranty terms, and long-term value to make a more informed purchasing decision.
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 10: COMMON MISTAKES TO AVOID
                  ------------------------------------------------------------- */}
              <section id="common-mistakes-to-avoid" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 10
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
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
                      mistake: 'Equipment that does not fit the available space or match the kitchen’s electrical connections can create installation problems and additional expenses. Complex cleaning requirements can also increase staff workload.',
                      avoid: 'Verify equipment dimensions, installation clearance, voltage, single-phase or three-phase power requirements, and cleaning procedures before purchasing. Choose equipment that is easy to operate, clean, and maintain.',
                    },
                    {
                      num: '4',
                      title: 'Choosing Undersized Refrigeration or Ventilation Systems',
                      mistake: 'Refrigerators with insufficient storage capacity may struggle to handle peak inventory requirements. Similarly, inadequate kitchen ventilation can lead to excessive heat, smoke, grease accumulation, and uncomfortable working conditions.',
                      avoid: 'Select commercial refrigeration equipment based on food storage volume, temperature requirements, and expected business growth. Plan exhaust hoods and ventilation systems according to cooking equipment, heat output, and applicable safety standards.',
                    },
                    {
                      num: '5',
                      title: 'Skipping Written Equipment Specifications and Warranty Terms',
                      mistake: 'Purchasing equipment without documented specifications or warranty conditions can lead to disputes over product quality, performance, and maintenance responsibilities.',
                      avoid: 'Request a detailed quotation that includes equipment model, dimensions, material specifications, capacity, power requirements, warranty period, installation charges, and after-sales support conditions. Keep copies of purchase invoices and manuals.',
                    },
                  ].map((item) => (
                    <div key={item.num} className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-red-100 text-[#DE1D3A] font-bold text-xs flex items-center justify-center shrink-0">
                          {item.num}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                      </div>
                      <div className="pl-8 space-y-2">
                        <p className="text-xs sm:text-sm text-slate-600">
                          <strong className="text-slate-900">The Problem:</strong> {item.mistake}
                        </p>
                        <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs sm:text-sm text-emerald-800 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>How to avoid it:</strong> {item.avoid}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-50 border-l-4 border-slate-900 rounded-r-xl text-xs sm:text-sm text-slate-700">
                  <strong>Final Tip:</strong> Before investing in restaurant kitchen equipment, prepare a complete equipment checklist and compare suppliers carefully. Choosing the right equipment based on kitchen requirements, operational efficiency, and long-term maintenance costs helps prevent expensive purchasing mistakes.
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 11: KERALA & PAN-INDIA SUPPLY
                  ------------------------------------------------------------- */}
              <section id="kerala-and-pan-india-supply" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 11
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    Buying Commercial Kitchen Equipment in Kerala &amp; Across India
                  </h2>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Finding a reliable commercial kitchen equipment supplier in Kerala is important for restaurants, hotels, cafés, bakeries, cloud kitchens, and catering businesses. Choosing a supplier that offers quality equipment, customization, installation assistance, and after-sales support can help businesses set up efficient kitchens and reduce long-term maintenance costs.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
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

                  <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                      <Truck className="w-5 h-5 text-[#DE1D3A]" />
                      <h3>Supply Across Kerala and India</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Restaurant owners in <strong>Kozhikode, Kochi, Thrissur, Palakkad</strong>, and other parts of Kerala can consider suppliers that provide equipment suitable for their kitchen requirements.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      When purchasing commercial kitchen equipment, confirm delivery availability, transportation charges, installation requirements, warranty coverage, and service support for your location. <strong>Cobolt Machineries provides commercial kitchen equipment solutions with delivery services across India</strong>, supporting businesses setting up new kitchens or upgrading existing facilities.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 shadow-md space-y-3">
                  <h3 className="text-lg font-bold text-white">Get Commercial Kitchen Equipment for Your Business</h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Whether you are opening a restaurant, expanding a bakery, or setting up a cloud kitchen, choosing equipment based on your menu, kitchen layout, and production capacity is essential.
                  </p>
                  <p className="text-xs text-slate-400">
                    For commercial kitchen equipment, customized stainless steel fabrication, and kitchen setup assistance, explore Cobolt Machineries or contact the team to discuss your business requirements.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/restaurant-hotel-kitchen-equipment-india"
                      className="px-4 py-2 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors"
                    >
                      Restaurant &amp; Hotel Equipment Solutions
                    </Link>
                    <Link
                      href="/contact"
                      className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors"
                    >
                      Contact Our Engineering Team
                    </Link>
                  </div>
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 12: FAQS (Interactive Accordion)
                  ------------------------------------------------------------- */}
              <section id="faqs" className="scroll-mt-24 space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#DE1D3A]">
                    Chapter 12
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all shadow-2xs"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveFaq(isOpen ? null : idx)}
                          className="w-full py-4 px-5 flex items-center justify-between text-left font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-50 transition-colors cursor-pointer"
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
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 bg-slate-50/40 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* -------------------------------------------------------------
                  SECTION 13: CONCLUSION & CALL TO ACTION
                  ------------------------------------------------------------- */}
              <section id="conclusion-cta" className="scroll-mt-24 pt-6">
                <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-8 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden text-left">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#DE1D3A]/20 rounded-full blur-[100px] pointer-events-none" />

                  <div className="relative z-10 space-y-5 max-w-2xl">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff6b81]">
                      Commercial Kitchen Consultation
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display leading-tight text-white">
                      Build Your High-Efficiency Kitchen with Cobolt Machineries
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Whether you need a custom-fabricated SS 304 commercial cooking range in Kerala, a multi-deck bakery setup in Bengaluru, or an industrial canteen installation pan-India, our engineers assist with layout planning, machinery manufacturing, on-site commissioning, and AMC.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href="/contact"
                        className="px-6 py-3 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#DE1D3A]/30 transition-all flex items-center gap-2 group"
                      >
                        <span>Request Free Equipment Quote</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                      <a
                        href="tel:+919061782023"
                        className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl border border-slate-700 transition-colors flex items-center gap-2"
                      >
                        <Phone className="w-4 h-4 text-emerald-400" />
                        <span>Call +91 9061782023</span>
                      </a>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#DE1D3A]" /> In-House SS 304 Fabrication
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#DE1D3A]" /> Pan-India Delivery &amp; Setup
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-[#DE1D3A]" /> AMC &amp; Spare Parts Support
                      </span>
                    </div>
                  </div>
                </div>
              </section>

            </article>

          </div>
        </div>
      </main>
    </PageWrapper>
  );
}
