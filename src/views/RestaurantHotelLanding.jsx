'use client';

import React, { useState, useId } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Phone,
  Mail,
  Building,
  User,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Layers,
  Wrench,
  DraftingCompass,
  Boxes,
  Compass,
  Check,
  Send,
  Sparkles,
  ShieldCheck,
  Truck,
  Flame,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { productsList } from '../data/products';
import { submitContactInquiry } from '../lib/api';

const getSrc = (img) => {
  if (!img) return '/slider1.webp';
  if (typeof img === 'object' && img?.src) return img.src;
  if (typeof img === 'string') {
    let s = img.trim();
    if (s.startsWith('http://cobolt-backend.onrender.com')) {
      s = s.replace('http://', 'https://');
    } else if (s.startsWith('http://') && s.includes('.onrender.com')) {
      s = s.replace('http://', 'https://');
    }
    return s;
  }
  return img;
};

// 10 Detailed FAQs provided by SEO team
const FAQS = [
  {
    question: 'What restaurant kitchen equipment does Cobolt Machineries offer?',
    answer:
      'Cobolt Machineries offers a range of commercial kitchen equipment, including cooking equipment, commercial fryers, baking ovens, food preparation machines, mixers, and stainless steel kitchen equipment. Product availability and specifications depend on the selected model and business requirements.',
  },
  {
    question: 'How do I choose the right kitchen equipment for my restaurant?',
    answer:
      "Start by considering your restaurant's menu, kitchen size, daily order volume, and available budget. Check equipment capacity, dimensions, power requirements, materials, and maintenance needs. Cobolt Machineries can help you explore suitable equipment options based on your kitchen requirements.",
  },
  {
    question: 'Does Cobolt Machineries provide kitchen equipment for hotels, cafés, and cloud kitchens?',
    answer:
      'Yes. Cobolt Machineries supplies commercial kitchen equipment suitable for different food businesses, including restaurants, hotels, cafés, bakeries, and cloud kitchens. Equipment selection depends on the menu, available space, and expected production capacity.',
  },
  {
    question: 'Can I order customized stainless steel kitchen equipment?',
    answer:
      'Yes. Cobolt Machineries offers custom stainless steel fabrication for commercial kitchens, including preparation tables, sinks, storage racks, counters, and other kitchen fixtures. Customization depends on the required dimensions, design, material specifications, and intended application.',
  },
  {
    question: 'What is the price of restaurant kitchen equipment in India?',
    answer:
      'Restaurant kitchen equipment prices vary depending on equipment type, size, capacity, material, brand, and technical specifications. A small restaurant may require fewer machines than a large commercial kitchen. Contact Cobolt Machineries with your equipment list or kitchen requirements to request a quotation.',
  },
  {
    question: 'Does Cobolt Machineries provide commercial kitchen planning and layout support?',
    answer:
      'Yes. Cobolt Machineries offers kitchen planning and engineering consulting services. These can help businesses evaluate equipment placement, kitchen workflow, available space, and utility requirements before purchasing or installing commercial kitchen equipment.',
  },
  {
    question: 'Does Cobolt Machineries deliver commercial kitchen equipment across India?',
    answer:
      'Cobolt Machineries is based in Manjeri, Malappuram, Kerala, and offers equipment delivery across India. Delivery availability, transportation charges, and estimated timelines depend on the equipment, order size, and destination. Confirm these details when requesting a quotation.',
  },
  {
    question: 'Does Cobolt Machineries provide installation support for kitchen equipment?',
    answer:
      'Cobolt Machineries offers equipment-related technical and engineering support. Installation requirements depend on the machine, site conditions, and utilities such as electricity, gas, water, and drainage. Customers should confirm installation scope and any additional charges before placing an order.',
  },
  {
    question: 'Does Cobolt Machineries offer warranty and after-sales maintenance services?',
    answer:
      'Cobolt Machineries provides warranty information and equipment maintenance services, including annual maintenance contract (AMC) options. Warranty coverage, spare-parts availability, service eligibility, and maintenance charges vary by product and agreement. Review the applicable terms before purchasing.',
  },
  {
    question: 'How can I request a quotation for restaurant kitchen equipment?',
    answer:
      'You can contact Cobolt Machineries at +91 9061782023 to request a quotation. Share the equipment name or model, required quantity, kitchen location, and any customization requirements. Providing your restaurant menu, kitchen dimensions, or equipment list can also help the team understand your needs and prepare a more relevant quotation.',
  },
];

export default function RestaurantHotelLanding() {
  const [expandedFaq, setExpandedFaq] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    category: 'Commercial Deep Fryers',
    message: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Find images from existing catalog
  const fryerProduct = productsList.find((p) => p.id === 'COMMERCIAL-DEEP-FRYER-GAS-AUTOMATIC') || {
    image: '/category/food.png',
  };
  const ovenProduct = productsList.find((p) => p.id === 'DA-M-GBO-1D2T') || {
    image: '/category/baking.png',
  };
  const mixerProduct = productsList.find((p) => p.id === 'DH-F-FREQUENCY-CHANGER-DOUGH-MIXERid') || {
    image: '/category/food.png',
  };
  const cookingProduct = productsList.find((p) => p.id === 'Dacota4BurnerCookingRangeStandardOven') || {
    image: '/category/cooking.png',
  };
  const ssProduct = productsList.find((p) => p.id === 'WORK-TABLE-WITH-OVERSHELF') || {
    image: '/category/stain.png',
  };

  // Categories configuration for Section 2
  const equipmentCategories = [
    {
      title: 'Commercial Deep Fryers',
      description:
        'Heavy-duty gas and electric open fryers and automated broast pressure fryers engineered for high-volume chicken, fries, and snack frying with rapid oil recovery.',
      image: fryerProduct.image,
      categoryUrl: '/products/category/food-preparation-machines',
      featuredUrl: '/products/COMMERCIAL-DEEP-FRYER-GAS-AUTOMATIC',
      featuredLabel: 'Gas Automatic Deep Fryer',
    },
    {
      title: 'Deck Ovens',
      description:
        'Multi-deck gas and electric commercial baking ovens with stone bases and independent heat controls for artisanal breads, pastries, sponge cakes, and high-temp pizzas.',
      image: ovenProduct.image,
      categoryUrl: '/products/category/baking-equipments',
      featuredUrl: '/products/DA-M-GBO-1D2T',
      featuredLabel: '1-Deck & Multi-Deck Baking Ovens',
    },
    {
      title: 'Commercial Food Mixers',
      description:
        'Industrial planetary dough mixers and frequency-changer food mixers designed to handle dense doughs, batters, and sauces with multi-speed durability.',
      image: mixerProduct.image,
      categoryUrl: '/products/category/food-preparation-machines',
      featuredUrl: '/products/DH-F-FREQUENCY-CHANGER-DOUGH-MIXERid',
      featuredLabel: 'Planetary Dough Mixers',
    },
    {
      title: 'Cooking Equipment',
      description:
        'Commercial 4-burner and 6-burner gas cooking ranges with built-in standard ovens, shawaya rotisserie machines, and heavy cooking lines built for long hours.',
      image: cookingProduct.image,
      categoryUrl: '/products/category/cooking-equipments',
      featuredUrl: '/products/Dacota4BurnerCookingRangeStandardOven',
      featuredLabel: 'Commercial Cooking Ranges',
    },
    {
      title: 'Stainless Steel Kitchen Fabrication',
      description:
        'Custom-fabricated food-grade SS304 and SS202 work tables with undershelves/overshelves, wash sinks, exhaust hoods, counters, and storage racks built to your floor layout.',
      image: ssProduct.image,
      categoryUrl: '/products/category/stainless-steel-fabrications',
      featuredUrl: '/products/WORK-TABLE-WITH-OVERSHELF',
      featuredLabel: 'SS Work Tables & Overshelves',
    },
  ];

  // Why choose Cobolt 4 points
  const whyChoosePoints = [
    {
      icon: Layers,
      title: 'Manufacturer and Supplier, Under One Roof',
      description:
        'Core cooking and fabrication equipment is built in-house in SS304/SS202 stainless steel; specialist machinery is sourced from established manufacturers and backed by our own installation and AMC — one point of contact whether a piece is custom-built or supplied.',
    },
    {
      icon: Wrench,
      title: 'Installed, Not Just Delivered',
      description:
        'Our own teams handle delivery and installation across India, and AMC keeps your kitchen running after the sale — not a one-time transaction.',
    },
    {
      icon: DraftingCompass,
      title: 'Built to Your Layout, Not Off a Shelf',
      description:
        'Kitchen planning and custom machinery design mean equipment that fits your actual power supply, floor plan, and menu — not a generic size.',
    },
    {
      icon: Boxes,
      title: 'One Supplier for the Whole Kitchen',
      description:
        'From cooking ranges to refrigeration to dishwashing, one manufacturer and supplier coordinates your whole build instead of five separate vendors.',
    },
  ];

  // How it works 4 steps
  const processSteps = [
    {
      step: '01',
      title: 'Consult',
      description:
        'Share your kitchen layout, menu, and volume; our team recommends equipment and configuration.',
    },
    {
      step: '02',
      title: 'Quote & Design',
      description:
        'Get an itemized quote and, for custom builds, a layout drawing before you commit.',
    },
    {
      step: '03',
      title: 'Fabricate & Deliver',
      description:
        'Your equipment is built in-house and delivered on a confirmed timeline.',
    },
    {
      step: '04',
      title: 'Install & Support',
      description:
        'Our team installs on-site, and AMC keeps it running after handover.',
    },
  ];

  // Validation
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[0-9+\s-]{8,20}$/.test(formData.phone)) {
      errors.phone = 'Please provide a valid phone number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.category.trim()) {
      errors.category = 'Please select the equipment required';
    }
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim().toLowerCase(),
        category: formData.category,
        serviceType: formData.category,
        subject: `Quote Request: ${formData.category} (Restaurant & Hotel Kitchen Equipment)`,
        message: formData.message.trim() || `Inquiry for ${formData.category} from ${formData.company || 'Hospitality Client'}.`,
      };

      await submitContactInquiry(payload);
      setIsSubmitted(true);
      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        category: 'Commercial Deep Fryers',
        message: '',
      });
    } catch (err) {
      console.error('Enquiry submission failed:', err);
      setSubmitError(
        err.message ||
          'Unable to submit your quote request at this moment. Please call our team directly at +91 9061782023.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageWrapper>
      {/* =========================================================================
          SECTION 1: HERO
          ========================================================================= */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-[#0F172A] text-white overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#DE1D3A]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#DE1D3A]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-400 mb-6 font-sans">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-600">/</span>
            <Link href="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200 font-medium truncate">
              Restaurant &amp; Hotel Kitchen Equipment
            </span>
          </nav>

          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#DE1D3A]/15 border border-[#DE1D3A]/30 text-[#DE1D3A] text-xs font-bold uppercase tracking-wider rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] animate-pulse" />
              Pan-India Kitchen Engineering &amp; AMC
            </div>

            {/* Main H1 */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display tracking-tight leading-tight">
              Restaurant and Hotel Kitchen Equipment Manufacturer &amp; Supplier in India
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-3xl font-sans">
              Looking for reliable restaurant and hotel kitchen equipment? We manufacture and supply high-quality commercial kitchen equipment designed for restaurants, hotels, bakeries, and cloud kitchens.
            </p>

            {/* Contextual links paragraph */}
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans">
              From high-efficiency <Link href="/products/category/cooking-equipments" className="text-[#DE1D3A] hover:underline">commercial cooking equipment</Link> and heavy-duty <Link href="/products/category/baking-equipments" className="text-[#DE1D3A] hover:underline">deck ovens</Link> to precision <Link href="/products/category/stainless-steel-fabrications" className="text-[#DE1D3A] hover:underline">stainless steel kitchen fabrication</Link>, Cobolt delivers turnkey setups engineered to fit your floor layout, power supply, and daily customer volume.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => scrollToSection('enquiry-form')}
                className="px-8 py-4 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Get a Free Equipment Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('equipment-categories')}
                className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Browse Equipment by Category</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Highlights Strip */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans text-slate-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#DE1D3A]" />
                <span>Food-Grade SS304/SS202</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#DE1D3A]" />
                <span>In-House Manufacturing</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#DE1D3A]" />
                <span>All-India Delivery &amp; Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#DE1D3A]" />
                <span>AMC &amp; Technician Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: ESSENTIAL RESTAURANT AND HOTEL KITCHEN EQUIPMENT
          ========================================================================= */}
      <section id="equipment-categories" className="py-20 sm:py-28 bg-[#F8FAFC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
            <span className="font-sans font-semibold tracking-wider text-xs text-[#DE1D3A] uppercase px-3.5 py-1.5 bg-[#FCE8EC]/70 rounded-full border border-[#DE1D3A]/20 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A]" />
              Core Product Categories
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] font-display tracking-tight">
              Essential Restaurant and Hotel Kitchen Equipment
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
              Explore our comprehensive range of heavy-duty commercial food machinery and modular stainless steel layouts, engineered for commercial kitchens across India.
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {equipmentCategories.map((item, idx) => {
              const imgSrc = getSrc(item.image);
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#DE1D3A]/30 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 text-left"
                >
                  <div>
                    {/* Image Area */}
                    <Link
                      href={item.categoryUrl}
                      className="block relative h-56 sm:h-64 bg-slate-50/50 flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden"
                    >
                      <Image
                        src={imgSrc}
                        alt={`${item.title} - Cobolt Machineries`}
                        width={360}
                        height={360}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
                        loading="lazy"
                        className="max-h-full max-w-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    {/* Content Area */}
                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#111827] group-hover:text-[#DE1D3A] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {item.description}
                      </p>
                      {/* Featured Model Anchor */}
                      <div className="pt-2 text-xs text-slate-500">
                        Popular model:{' '}
                        <Link href={item.featuredUrl} className="text-[#DE1D3A] font-semibold hover:underline">
                          {item.featuredLabel}
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="p-6 sm:p-7 pt-0">
                    <Link
                      href={item.categoryUrl}
                      className="w-full py-3 px-4 rounded-xl bg-slate-900 group-hover:bg-[#DE1D3A] text-white transition-colors duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm"
                    >
                      <span>View Products</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick link to all products catalog */}
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#DE1D3A] hover:underline font-sans"
            >
              <span>Explore our full catalog of 90+ industrial machines</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: ENQUIRY FORM
          ========================================================================= */}
      <section id="enquiry-form" className="py-20 sm:py-28 bg-white border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="font-sans font-semibold tracking-wider text-xs text-[#DE1D3A] uppercase px-3.5 py-1.5 bg-[#FCE8EC]/70 rounded-full border border-[#DE1D3A]/20 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A]" />
              B2B Equipment Consultation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] font-display tracking-tight">
              Request a Free Quote
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
              Tell us about your kitchen requirements, daily covers, and timeline. Our commercial kitchen engineers will share an itemized equipment estimate.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl p-6 sm:p-10 md:p-12 shadow-lg shadow-slate-100">
            {isSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 text-left space-y-2 animate-fadeIn">
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-emerald-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span>Equipment Quote Request Received!</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-700 leading-relaxed font-sans">
                  Thank you for connecting with Cobolt Machineries. Our system engineers will review your equipment specifications and contact you shortly with an itemized proposal.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-bold text-emerald-800 underline hover:text-emerald-900 cursor-pointer"
                  >
                    Submit another quote request
                  </button>
                </div>
              </div>
            ) : null}

            {submitError ? (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs mb-6 flex items-start gap-2.5 text-left">
                <AlertCircle className="w-4 h-4 text-[#DE1D3A] flex-shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            ) : null}

            {!isSubmitted && (
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="landing-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="landing-name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-white text-sm text-slate-900 rounded-xl border ${
                          formErrors.name ? 'border-[#DE1D3A] ring-1 ring-[#DE1D3A]' : 'border-slate-200 focus:border-[#DE1D3A]'
                        } focus:outline-none focus:ring-2 focus:ring-[#DE1D3A]/20 transition-all`}
                        placeholder="e.g. Vikram Singhania"
                      />
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {formErrors.name && (
                      <p className="text-[#DE1D3A] text-xs font-semibold">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Company / Business Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="landing-company" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Company / Business Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="landing-company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-white text-sm text-slate-900 rounded-xl border border-slate-200 focus:border-[#DE1D3A] focus:outline-none focus:ring-2 focus:ring-[#DE1D3A]/20 transition-all"
                        placeholder="e.g. Spice Route Hospitality"
                      />
                      <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="landing-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="landing-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-white text-sm text-slate-900 rounded-xl border ${
                          formErrors.phone ? 'border-[#DE1D3A] ring-1 ring-[#DE1D3A]' : 'border-slate-200 focus:border-[#DE1D3A]'
                        } focus:outline-none focus:ring-2 focus:ring-[#DE1D3A]/20 transition-all`}
                        placeholder="e.g. +91 90617 82023"
                      />
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {formErrors.phone && (
                      <p className="text-[#DE1D3A] text-xs font-semibold">{formErrors.phone}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label htmlFor="landing-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="landing-email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-white text-sm text-slate-900 rounded-xl border ${
                          formErrors.email ? 'border-[#DE1D3A] ring-1 ring-[#DE1D3A]' : 'border-slate-200 focus:border-[#DE1D3A]'
                        } focus:outline-none focus:ring-2 focus:ring-[#DE1D3A]/20 transition-all`}
                        placeholder="e.g. purchasing@hotelspicewind.com"
                      />
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {formErrors.email && (
                      <p className="text-[#DE1D3A] text-xs font-semibold">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Equipment Required Dropdown */}
                <div className="space-y-1.5">
                  <label htmlFor="landing-category" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Equipment Required *
                  </label>
                  <div className="relative">
                    <select
                      id="landing-category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white text-sm text-slate-900 rounded-xl border border-slate-200 focus:border-[#DE1D3A] focus:outline-none focus:ring-2 focus:ring-[#DE1D3A]/20 transition-all appearance-none cursor-pointer"
                    >
                      <option value="Commercial Deep Fryers">Commercial Deep Fryers (Gas &amp; Electric)</option>
                      <option value="Deck Ovens">Deck Ovens &amp; Bakery Equipment</option>
                      <option value="Commercial Food Mixers">Commercial Food Mixers &amp; Planetary Mixers</option>
                      <option value="Cooking Equipment">Commercial Cooking Equipment &amp; Gas Ranges</option>
                      <option value="Stainless Steel Kitchen Fabrication">Stainless Steel Kitchen Fabrication (Tables, Sinks, Hoods)</option>
                      <option value="Commercial Refrigeration">Commercial Refrigeration &amp; Chillers</option>
                      <option value="Complete Kitchen Setup">Complete Restaurant / Hotel Kitchen Setup</option>
                      <option value="Custom Fabrication Consulting">Custom Kitchen Planning &amp; AMC</option>
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Message / Requirements */}
                <div className="space-y-1.5">
                  <label htmlFor="landing-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Message / Requirements
                  </label>
                  <textarea
                    id="landing-message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white text-sm text-slate-900 rounded-xl border border-slate-200 focus:border-[#DE1D3A] focus:outline-none focus:ring-2 focus:ring-[#DE1D3A]/20 transition-all"
                    placeholder="Provide details about your kitchen layout, capacity requirements, daily covers, or power setup..."
                  />
                </div>

                {/* Submit button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/25 hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting Quote Request...
                      </span>
                    ) : (
                      <>
                        <span>Request a Free Quote</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2 text-center text-xs text-slate-500 font-sans">
                  Prefer direct phone consultation? Call{' '}
                  <a href="tel:+919061782023" className="text-[#DE1D3A] font-bold hover:underline">
                    +91 9061782023
                  </a>{' '}
                  (Mon - Sat: 9:00 AM - 8:00 PM IST)
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: WHY CHOOSE COBOLT?
          ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
            <span className="font-sans font-semibold tracking-wider text-xs text-[#DE1D3A] uppercase px-3.5 py-1.5 bg-[#FCE8EC]/70 rounded-full border border-[#DE1D3A]/20 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A]" />
              Engineering Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] font-display tracking-tight">
              Why Choose Cobolt
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
              We eliminate the friction of juggling multiple equipment vendors by providing in-house stainless steel manufacturing, certified specialist machinery, and nationwide technical support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
            {whyChoosePoints.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-[#DE1D3A]/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#DE1D3A]/10 text-[#DE1D3A] flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#111827] font-display">
                      {idx + 1}. {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contextual link to About Us */}
          <div className="mt-12 text-center">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#DE1D3A] hover:underline font-sans"
            >
              <span>Learn more about our Malappuram manufacturing facility &amp; engineering standards</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: HOW IT WORKS
          ========================================================================= */}
      <section className="py-20 sm:py-28 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 space-y-3">
            <span className="font-sans font-semibold tracking-wider text-xs text-[#DE1D3A] uppercase px-3.5 py-1.5 bg-[#FCE8EC]/70 rounded-full border border-[#DE1D3A]/20 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A]" />
              Four-Stage Execution
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] font-display tracking-tight">
              How It Works
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
              A transparent, structured workflow ensuring your commercial kitchen equipment is sized accurately, fabricated properly, and commissioned seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative bg-[#F8FAFC] rounded-3xl p-6 sm:p-8 border border-slate-200 hover:border-[#DE1D3A]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="font-mono text-3xl font-extrabold text-[#DE1D3A]">
                    {step.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] font-display">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* How It Works CTA */}
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => scrollToSection('enquiry-form')}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Start With a Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="font-sans font-semibold tracking-wider text-xs text-[#DE1D3A] uppercase px-3.5 py-1.5 bg-[#FCE8EC]/70 rounded-full border border-[#DE1D3A]/20 inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A]" />
              Hospitality Equipment Insights
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] font-display tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[#64748B] text-sm sm:text-base leading-relaxed">
              Practical answers regarding restaurant equipment sizing, stainless steel grades, customization, and nationwide installation.
            </p>
          </div>

          <div className="space-y-3.5 text-left">
            {FAQS.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-xs ${
                    isOpen
                      ? 'border-[#DE1D3A]/30 shadow-md shadow-[#DE1D3A]/5 ring-1 ring-[#DE1D3A]/10'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-slate-900 hover:text-[#DE1D3A] transition-colors cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-start gap-3">
                      <span className="text-xs font-mono font-bold text-[#DE1D3A] px-2 py-0.5 bg-[#FCE8EC]/50 rounded mt-0.5 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="group-hover:text-[#DE1D3A] transition-colors">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-[#DE1D3A]' : 'group-hover:text-slate-600'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100 pl-14">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center p-6 bg-white border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="text-center sm:text-left">
              <h4 className="font-display font-bold text-sm text-slate-900">
                Have specific layout dimensions or customized equipment questions?
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Our kitchen engineering team in Kerala is ready to assist you.
              </p>
            </div>
            <Link
              href="/contact"
              className="whitespace-nowrap px-5 py-2.5 bg-slate-900 hover:bg-[#DE1D3A] text-white text-xs font-bold rounded-xl transition-colors duration-300 inline-flex items-center gap-1.5 shadow-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FINAL CTA
          ========================================================================= */}
      <section className="py-24 sm:py-32 bg-gradient-to-br from-[#121824] via-[#0B0F19] to-[#121824] text-white relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#DE1D3A]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#DE1D3A]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl relative overflow-hidden space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#DE1D3A]/15 border border-[#DE1D3A]/30 text-[#DE1D3A] text-xs font-bold uppercase tracking-widest rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] animate-pulse" />
              Turnkey Hospitality Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display tracking-tight leading-tight">
              Planning Your Commercial Kitchen?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-sans">
              Find the right commercial kitchen equipment for your restaurant, hotel, bakery or cloud kitchen. Contact Cobolt Machineries for expert guidance and a customized quotation.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => scrollToSection('enquiry-form')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/25 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:+919061782023"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#DE1D3A]" />
                <span>Call Now: +91 9061782023</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
