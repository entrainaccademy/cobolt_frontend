'use client';

import React, { useState, useRef, useEffect } from 'react';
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
  Check,
  Send,
  ShieldCheck,
  Truck,
  Settings,
  Users,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import ClientMarquee from '../components/ClientMarquee';
import { productsList } from '../data/products';
import { submitContactInquiry } from '../lib/api';

// Client Brands Logos (from Home.jsx)
import brandimg1 from '../assets/brand_img01.png';
import brandimg2 from '../assets/brand_img02.png';
import brandimg3 from '../assets/brand_img03.png';
import brandimg4 from '../assets/brand_img04.png';
import brandimg5 from '../assets/brand_img05.png';
import brandimg6 from '../assets/brand_img06.png';
import brandimg8 from '../assets/brand_img08.png';
import brandimg9 from '../assets/brand_img09.png';
import brandimg11 from '../assets/brand_img11.png';
import brandimg12 from '../assets/brand_img12.png';
import brandimg13 from '../assets/brand_img13.png';
import brandimg16 from '../assets/sattara2n.png';
import brandimg17 from '../assets/supreme2.webp';
import brandimg18 from '../assets/mfc.webp';
import brandimg19 from '../assets/eatveg.webp';

const brandLogos = [
  brandimg8,
  brandimg6,
  brandimg11,
  brandimg12,
  brandimg16,
  brandimg9,
  brandimg17,
  brandimg18,
  brandimg19,
];

const brandLogosinmobile = [
  brandimg8,
  brandimg6,
  brandimg11,
  brandimg12,
  brandimg13,
  brandimg16,
  brandimg9,
  brandimg1,
  brandimg2,
  brandimg3,
  brandimg4,
  brandimg5,
  brandimg18,
  brandimg19,
];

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
  const mobileVideoRef = useRef(null);
  const desktopVideoRef = useRef(null);

  // Video Autoplay Kickstart (matches Home.jsx lines 580-616)
  useEffect(() => {
    const startPlayback = (video) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {});
      }
    };

    startPlayback(mobileVideoRef.current);
    startPlayback(desktopVideoRef.current);

    const kickstartAutoplay = () => {
      startPlayback(mobileVideoRef.current);
      startPlayback(desktopVideoRef.current);
    };

    window.addEventListener('touchstart', kickstartAutoplay, { once: true, passive: true });
    window.addEventListener('touchend', kickstartAutoplay, { once: true, passive: true });
    window.addEventListener('click', kickstartAutoplay, { once: true, passive: true });
    window.addEventListener('scroll', kickstartAutoplay, { once: true, passive: true });

    return () => {
      window.removeEventListener('touchstart', kickstartAutoplay);
      window.removeEventListener('touchend', kickstartAutoplay);
      window.removeEventListener('click', kickstartAutoplay);
      window.removeEventListener('scroll', kickstartAutoplay);
    };
  }, []);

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

  // Find images from existing catalog & public categories
  const fryerProduct = productsList.find((p) => p.id === 'COMMERCIAL-DEEP-FRYER-GAS-AUTOMATIC') || {
    image: '/category/food.png',
  };

  // 5 Essential Product Categories matching Home.jsx 5-card layout & styling
  const equipmentCategories = [
    {
      title: 'Commercial Deep Fryers',
      description: 'Heavy-duty open and automatic broast fryers built for high-volume rapid oil recovery.',
      image: fryerProduct.image || '/category/food.png',
      categoryUrl: '/products/category/food-preparation-machines',
      featuredUrl: '/products/COMMERCIAL-DEEP-FRYER-GAS-AUTOMATIC',
      featuredLabel: 'Gas Automatic Deep Fryer',
    },
    {
      title: 'Deck Ovens',
      description: 'Industrial multi-deck gas and electric baking ovens with precision stone heat control.',
      image: '/category/baking.png',
      categoryUrl: '/products/category/baking-equipments',
      featuredUrl: '/products/DA-M-GBO-1D2T',
      featuredLabel: '1-Deck & Multi-Deck Ovens',
    },
    {
      title: 'Commercial Food Mixers',
      description: 'Planetary dough mixers and frequency-changer food mixers for commercial bakeries.',
      image: '/category/food.png',
      categoryUrl: '/products/category/food-preparation-machines',
      featuredUrl: '/products/DH-F-FREQUENCY-CHANGER-DOUGH-MIXERid',
      featuredLabel: 'Planetary Dough Mixers',
    },
    {
      title: 'Cooking Equipment',
      description: 'Commercial 4 & 6 burner gas cooking ranges with standard ovens and shawaya rotisseries.',
      image: '/category/cooking.png',
      categoryUrl: '/products/category/cooking-equipments',
      featuredUrl: '/products/Dacota4BurnerCookingRangeStandardOven',
      featuredLabel: 'Commercial Cooking Ranges',
    },
    {
      title: 'Stainless Steel Kitchen Fabrication',
      description: 'Food-grade SS304/SS202 prep tables, overshelves, sinks, and commercial exhaust hoods.',
      image: '/category/stain.png',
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
          SECTION 1: HERO (Cinematic video & ambient lighting matching Home.jsx)
          ========================================================================= */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] w-full overflow-hidden bg-[#0A0E17] text-white flex items-center">
        {/* Cinematic Video & High-Res Posters Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Mobile Video (< 768px) */}
          <video
            ref={mobileVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/heroinmobile_poster.webp"
            className="w-full h-full object-cover object-center block md:hidden scale-105"
          >
            <source src="/heroinmobile.MP4" type='video/mp4; codecs="hvc1,hevc"' />
            <source src="/mainvd5mb.mp4" type="video/mp4" />
          </video>

          {/* Desktop / Tablet Video (>= 768px) */}
          <video
            ref={desktopVideoRef}
            src="/mainvd5mb.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/mainvd5mb_poster.webp"
            className="w-full h-full object-cover object-center hidden md:block scale-105"
          >
            <source src="/mainvd5mb.mp4" type="video/mp4" />
          </video>

          {/* Multi-layered dark gradients for crisp text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/92 sm:via-[#0B0F19]/85 to-[#0B0F19]/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/80 via-transparent to-[#0B0F19]" />
          
          {/* Brand crimson ambient glow effects */}
          <div className="absolute -top-32 -left-32 w-[460px] h-[460px] bg-[#DE1D3A]/25 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#DE1D3A]/10 rounded-full blur-[160px]" />
          
          {/* Subtle industrial precision grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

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
            {/* Main H1 - Two tone matching Home.jsx line 727 */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight font-display tracking-tight">
              <span className="text-white">Restaurant and Hotel Kitchen Equipment</span>{' '}
              <span className="text-[#ec3d57] [text-shadow:_0_2px_12px_rgba(222,29,58,0.2)]">
                Manufacturer &amp; Supplier in India
              </span>
            </h1>

            {/* Description matching Home.jsx paragraph style */}
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed font-sans max-w-3xl font-normal">
              Looking for reliable restaurant and hotel kitchen equipment? We manufacture and supply high-quality commercial kitchen equipment designed for restaurants, hotels, bakeries, and cloud kitchens.
            </p>

            {/* Contextual links paragraph */}
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl font-sans">
              From high-efficiency{' '}
              <Link href="/products/category/cooking-equipments" className="text-[#DE1D3A] hover:underline font-semibold">
                commercial cooking equipment
              </Link>{' '}
              and heavy-duty{' '}
              <Link href="/products/category/baking-equipments" className="text-[#DE1D3A] hover:underline font-semibold">
                deck ovens
              </Link>{' '}
              to precision{' '}
              <Link href="/products/category/stainless-steel-fabrications" className="text-[#DE1D3A] hover:underline font-semibold">
                stainless steel kitchen fabrication
              </Link>
              , Cobolt delivers turnkey setups engineered to fit your floor layout, power supply, and daily customer volume.
            </p>

            {/* Clear Action Buttons matching Home.jsx lines 742-756 */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => scrollToSection('enquiry-form')}
                className="px-5 py-2.5 sm:px-6 sm:py-3 bg-[#DE1D3A] hover:bg-[#B7152D] text-white text-sm font-semibold rounded-md shadow-lg shadow-[#DE1D3A]/30 hover:shadow-xl transition-all duration-300 flex items-center group font-sans cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Get a Free Equipment Quote</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('equipment-categories')}
                className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-md border border-white/20 shadow-sm transition-all duration-300 font-sans hover:-translate-y-0.5 active:translate-y-0 flex items-center cursor-pointer"
              >
                <span>Browse Equipment by Category</span>
                <ChevronDown className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2A: TRUST BAR (Matches Home.jsx Section 2 lines 764-834)
          ========================================================================= */}
      <section className="py-3 sm:py-7 lg:py-8 bg-[#F8FAFC] border-b border-gray-200 text-gray-900 overflow-hidden">
        {/* Mobile View: Clean single flex-row */}
        <div className="sm:hidden px-3 py-2 flex flex-row items-center justify-between text-center max-w-md mx-auto">
          <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
            <span className="font-medium text-lg xs:text-xl text-slate-900 tracking-tight leading-none">6+</span>
            <h3 className="font-semibold text-[11px] xs:text-xs text-slate-600 tracking-tight leading-tight mt-1 text-center">
              Years Experience
            </h3>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
            <span className="font-medium text-lg xs:text-xl text-slate-900 tracking-tight leading-none">3000+</span>
            <h3 className="font-semibold text-[11px] xs:text-xs text-slate-600 tracking-tight leading-tight mt-1 text-center">
              Customers Served
            </h3>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
            <span className="font-medium text-lg xs:text-xl text-slate-900 tracking-tight leading-none">100%</span>
            <h3 className="font-semibold text-[11px] xs:text-xs text-slate-600 tracking-tight leading-tight mt-1 text-center">
              SS304/SS202
            </h3>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
            <span className="font-medium text-lg xs:text-xl text-slate-900 tracking-tight leading-none">All India</span>
            <h3 className="font-semibold text-[11px] xs:text-xs text-slate-600 tracking-tight leading-tight mt-1 text-center">
              Delivery &amp; AMC
            </h3>
          </div>
        </div>

        {/* Tablet & Desktop View: 4-Column Divider Bar */}
        <div className="hidden sm:block max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-gray-200">
            <div className="py-3.5 sm:py-3 lg:py-1 lg:pr-6 xl:pr-8">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="shrink-0 flex items-center justify-center">
                  <Settings className="sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-slate-700" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex flex-col justify-center text-left">
                  <h3 className="font-medium sm:text-sm lg:text-[15px] xl:text-base text-gray-900 tracking-tight leading-snug">
                    6+ Years Experience
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-normal mt-0.5 sm:mt-1">
                    Serving food businesses since 2020
                  </p>
                </div>
              </div>
            </div>

            <div className="py-3.5 sm:py-3 lg:py-1 lg:px-6 xl:px-8 sm:px-4">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="shrink-0 flex items-center justify-center">
                  <Users className="sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-slate-700" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex flex-col justify-center text-left">
                  <h3 className="font-medium sm:text-sm lg:text-[15px] xl:text-base text-gray-900 tracking-tight leading-snug">
                    3000+ Customers Served
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-normal mt-0.5 sm:mt-1">
                    Trusted across hospitality brands
                  </p>
                </div>
              </div>
            </div>

            <div className="py-3.5 sm:py-3 lg:py-1 lg:px-6 xl:px-8 sm:px-4">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="shrink-0 flex items-center justify-center">
                  <ShieldCheck className="sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-slate-700" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex flex-col justify-center text-left">
                  <h3 className="font-medium sm:text-sm lg:text-[15px] xl:text-base text-gray-900 tracking-tight leading-snug">
                    Food-Grade Stainless Steel
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-normal mt-0.5 sm:mt-1">
                    In-house SS304 and SS202 fabrication
                  </p>
                </div>
              </div>
            </div>

            <div className="py-3.5 sm:py-3 lg:py-1 lg:pl-6 xl:pl-8 sm:pl-6">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="shrink-0 flex items-center justify-center">
                  <Truck className="sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-slate-700" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex flex-col justify-center text-left">
                  <h3 className="font-medium sm:text-sm lg:text-[15px] xl:text-base text-gray-900 tracking-tight leading-snug">
                    All-India Delivery &amp; Setup
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-500 font-normal leading-normal mt-0.5 sm:mt-1">
                    On-site installation &amp; AMC support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Marquee Strip matching Home.jsx lines 836-842 */}
      <ClientMarquee
        brandLogos={brandLogos}
        brandLogosinmobile={brandLogosinmobile}
      />

      {/* =========================================================================
          SECTION 2B: ESSENTIAL RESTAURANT AND HOTEL KITCHEN EQUIPMENT
          (Matches Home.jsx Section 3 lines 846-904: 5-column grid & card styles)
          ========================================================================= */}
      <section id="equipment-categories" className="py-14 sm:py-20 bg-[#F8FAFC] relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#111827] font-display capitalize tracking-tight">
              Essential Restaurant and Hotel Kitchen Equipment
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
              Explore our core commercial kitchen machinery divisions engineered for restaurants, hotels, bakeries, and cloud kitchens across India.
            </p>
          </div>

          {/* 5 Prominent Category Cards (Matches Home.jsx lines 857-891) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {equipmentCategories.map((cat) => (
              <div
                key={cat.title}
                className="group bg-[#F8FAFC] rounded-3xl hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] transition-all duration-300 p-5 sm:p-6 flex flex-col items-center justify-between text-center hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Category Image Frame */}
                <Link
                  href={cat.categoryUrl}
                  className="relative w-full rounded-2xl bg-[#F8FAFC] group-hover:from-red-50/40 group-hover:via-white group-hover:to-red-50/30 border border-gray-400/5 group-hover:border-red-100/80 h-36 sm:h-44 md:h-48 flex items-center justify-center p-3 sm:p-4 mb-3 transition-all duration-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)] group-hover:shadow-[0_8px_20px_rgba(222,29,58,0.06)] overflow-hidden"
                >
                  <Image
                    src={getSrc(cat.image)}
                    alt={`${cat.title} - Cobolt Machineries`}
                    width={260}
                    height={260}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
                    loading="lazy"
                    className="max-h-full max-w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.08)] group-hover:drop-shadow-[0_10px_20px_rgba(0,0,0,0.12)] group-hover:scale-105 transition-all duration-300"
                  />
                </Link>

                {/* Category Title & Description & Link */}
                <div className="w-full flex flex-col items-center pt-1">
                  <Link href={cat.categoryUrl}>
                    <h3 className="font-bold text-xs sm:text-sm lg:text-[15px] text-gray-900 group-hover:text-[#DE1D3A] transition-colors leading-snug line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
                      {cat.title}
                    </h3>
                  </Link>

                  <p className="text-[11px] sm:text-xs text-[#6B7280] leading-relaxed font-sans line-clamp-3 mt-1.5 mb-3">
                    {cat.description}
                  </p>

                  <Link
                    href={cat.categoryUrl}
                    className="mt-auto text-xs sm:text-sm font-semibold text-red-500 group-hover:text-[#DE1D3A] transition-colors inline-flex items-center gap-1 font-sans"
                  >
                    <span>View Products</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* All Product Button (Matches Home.jsx lines 893-902) */}
          <div className="mt-10 sm:mt-12 text-center flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/20 hover:shadow-xl hover:shadow-[#DE1D3A]/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 group cursor-pointer"
            >
              <span>all product</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: ENQUIRY FORM (Matches Contact.jsx inputs & Cobolt branding)
          ========================================================================= */}
      <section id="enquiry-form" className="py-16 sm:py-24 bg-white border-y border-[#E5E7EB] scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#111827] font-display tracking-tight">
              Request a Free Equipment Quote
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
              Tell us about your kitchen requirements, daily covers, and timeline. Our commercial kitchen engineers will share an itemized equipment estimate.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-3xl p-6 sm:p-10 md:p-12 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
            {isSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 text-left space-y-2">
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
                  <div className="group relative">
                    <label htmlFor="landing-name" className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="landing-name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-[#FFFFFF] text-sm text-[#111827] rounded-xl border ${
                          formErrors.name ? 'border-[#DE1D3A] focus:ring-[#DE1D3A]/20' : 'border-[#E5E7EB] focus:ring-[#DE1D3A]/10'
                        } focus:outline-none focus:ring-4 focus:border-[#DE1D3A] transition-all duration-300`}
                        placeholder="e.g. Vikram Singhania"
                      />
                      <User className="w-4 h-4 text-[#6B7280]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none group-focus-within:text-[#DE1D3A] transition-colors duration-300" />
                    </div>
                    {formErrors.name && (
                      <p className="text-[#DE1D3A] text-[10px] font-semibold mt-1.5">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Company / Business Name */}
                  <div className="group relative">
                    <label htmlFor="landing-company" className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                      Company / Business Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="landing-company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-[#FFFFFF] text-sm text-[#111827] rounded-xl border border-[#E5E7EB] focus:ring-[#DE1D3A]/10 focus:outline-none focus:ring-4 focus:border-[#DE1D3A] transition-all duration-300"
                        placeholder="e.g. Spice Route Hospitality"
                      />
                      <Building className="w-4 h-4 text-[#6B7280]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none group-focus-within:text-[#DE1D3A] transition-colors duration-300" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="group relative">
                    <label htmlFor="landing-phone" className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="landing-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-[#FFFFFF] text-sm text-[#111827] rounded-xl border ${
                          formErrors.phone ? 'border-[#DE1D3A] focus:ring-[#DE1D3A]/20' : 'border-[#E5E7EB] focus:ring-[#DE1D3A]/10'
                        } focus:outline-none focus:ring-4 focus:border-[#DE1D3A] transition-all duration-300`}
                        placeholder="e.g. +91 90617 82023"
                      />
                      <Phone className="w-4 h-4 text-[#6B7280]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none group-focus-within:text-[#DE1D3A] transition-colors duration-300" />
                    </div>
                    {formErrors.phone && (
                      <p className="text-[#DE1D3A] text-[10px] font-semibold mt-1.5">{formErrors.phone}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="group relative">
                    <label htmlFor="landing-email" className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="landing-email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-[#FFFFFF] text-sm text-[#111827] rounded-xl border ${
                          formErrors.email ? 'border-[#DE1D3A] focus:ring-[#DE1D3A]/20' : 'border-[#E5E7EB] focus:ring-[#DE1D3A]/10'
                        } focus:outline-none focus:ring-4 focus:border-[#DE1D3A] transition-all duration-300`}
                        placeholder="e.g. purchasing@hotelspicewind.com"
                      />
                      <Mail className="w-4 h-4 text-[#6B7280]/65 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none group-focus-within:text-[#DE1D3A] transition-colors duration-300" />
                    </div>
                    {formErrors.email && (
                      <p className="text-[#DE1D3A] text-[10px] font-semibold mt-1.5">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Equipment Required Dropdown */}
                <div className="group relative">
                  <label htmlFor="landing-category" className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                    Equipment Required *
                  </label>
                  <div className="relative">
                    <select
                      id="landing-category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#FFFFFF] text-sm text-[#111827] rounded-xl border border-[#E5E7EB] focus:ring-[#DE1D3A]/10 focus:outline-none focus:ring-4 focus:border-[#DE1D3A] transition-all duration-300 appearance-none cursor-pointer"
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
                <div className="group relative">
                  <label htmlFor="landing-message" className="block text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2">
                    Message / Requirements
                  </label>
                  <textarea
                    id="landing-message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#FFFFFF] text-sm text-[#111827] rounded-xl border border-[#E5E7EB] focus:ring-[#DE1D3A]/10 focus:outline-none focus:ring-4 focus:border-[#DE1D3A] transition-all duration-300"
                    placeholder="Provide details about your kitchen layout, capacity requirements, daily covers, or power setup..."
                  />
                </div>

                {/* Submit button matching Home.jsx & Contact.jsx */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/20 hover:shadow-xl hover:shadow-[#DE1D3A]/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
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
          SECTION 4: WHY CHOOSE COBOLT (Matches Home.jsx Section 4 style)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#111827] font-display capitalize tracking-tight">
              Why Choose Cobolt
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
              We eliminate the friction of juggling multiple equipment vendors by providing in-house stainless steel manufacturing, certified specialist machinery, and nationwide technical support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
            {whyChoosePoints.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E7EB] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] hover:border-red-100/80 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-[#DE1D3A] flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#111827] font-display">
                      {idx + 1}. {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contextual link to About Us matching Home.jsx line 960 */}
          <div className="mt-10 text-center">
            <Link
              href="/about"
              className="inline-flex items-center text-[#DE1D3A] hover:text-[#B7152D] font-bold text-sm transition-colors duration-200 group"
            >
              <span>Learn more about our Malappuram manufacturing facility &amp; engineering standards</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: HOW IT WORKS (Structured process workflow)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[#111827] font-display capitalize tracking-tight">
              How It Works
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
              A transparent, structured workflow ensuring your commercial kitchen equipment is sized accurately, fabricated properly, and commissioned seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 text-left">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 border border-[#E5E7EB] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] hover:border-red-100/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#DE1D3A]">
                    {step.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#111827] font-display">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* How It Works CTA */}
          <div className="mt-10 sm:mt-12 text-center flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('enquiry-form')}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-[#DE1D3A]/20 hover:shadow-xl hover:shadow-[#DE1D3A]/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 group cursor-pointer"
            >
              <span>Start With a Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS
          (Matches Home.jsx FAQ section exactly lines 984-1063)
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-slate-200/80 relative overflow-hidden">
        {/* Decorative background glows matching Home.jsx */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#DE1D3A]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-200/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#111827] font-display tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
              Common questions about commercial restaurant equipment sizing, stainless steel grades, customization, and pan-India setup.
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
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-slate-800 hover:text-[#DE1D3A] transition-colors cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-start gap-3">
                      <span className="text-xs font-poppins font-thin text-[#8d8a8a] px-2 py-0.5 rounded mt-0.5 shrink-0">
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

          {/* Direct Support Note matching Home.jsx lines 1048-1060 */}
          <div className="mt-12 text-center p-6 bg-white border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="text-center sm:text-left">
              <h4 className="font-display font-bold text-sm text-slate-900">
                Have a custom kitchen layout or specific machinery query?
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Our technical consultants in Kerala provide end-to-end guidance from sizing to setup.
              </p>
            </div>
            <Link
              href="/contact"
              className="whitespace-nowrap px-5 py-2.5 bg-slate-900 hover:bg-[#DE1D3A] text-white text-xs font-bold rounded-xl transition-colors duration-300 inline-flex items-center gap-1.5 shadow-sm"
            >
              <span>Consult Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FINAL CTA (Matches Home.jsx Operational Support Banner lines 1065-1108)
          ========================================================================= */}
      <section className="py-28 bg-gradient-to-br from-[#121824] via-[#0B0F19] to-[#121824] text-white relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#DE1D3A]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#DE1D3A]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-3xl p-6 sm:p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#DE1D3A]/5 to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#DE1D3A]/10 border border-[#DE1D3A]/20 text-[#DE1D3A] text-xs font-bold uppercase tracking-widest rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DE1D3A] animate-pulse" />
                Operational Support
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
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] hover:from-[#B7152D] hover:to-[#DE1D3A] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#DE1D3A]/20 hover:shadow-xl hover:shadow-[#DE1D3A]/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center group cursor-pointer"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <a
                  href="tel:+919061782023"
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95"
                >
                  <Phone className="w-4 h-4 text-[#DE1D3A]" />
                  <span>Call Now: +91 9061782023</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Action Button matching Home.jsx lines 1110-1125 */}
      <a
        href="https://wa.me/919061782023"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-[#DE1D3A] to-[#FF6B81] shadow-2xl shadow-[#DE1D3A]/25 hover:from-[#DE1D3A] hover:to-[#F04A63] text-white rounded-full transition-all duration-300 flex items-center justify-center animate-pulse-glow hover:scale-105 active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="w-7 h-7 text-white fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.549 4.18 1.597 6.009L.057 24l6.163-1.619c1.77.962 3.766 1.468 5.78 1.468 6.626 0 12.004-5.378 12.004-12.004C24.004 5.378 18.626 0 12.004 0zm0 22.015c-1.804 0-3.578-.485-5.127-1.402l-.367-.218-3.805 1.002.998-3.662-.24-.383a9.96 9.96 0 01-1.528-5.348c0-5.518 4.49-10.008 10.008-10.008 5.518 0 10.008 4.49 10.008 10.008-.002 5.522-4.492 10.012-10.008 10.012zm5.496-7.502c-.302-.152-1.785-.881-2.062-.981-.277-.101-.48-.152-.68.152-.201.303-.781.982-.957 1.183-.176.201-.353.227-.655.076-1.205-.603-2.072-1.054-2.898-2.47-.197-.339.197-.315.565-1.05.06-.121.03-.227-.015-.328-.045-.101-.48-1.153-.658-1.58-.173-.418-.348-.362-.48-.369-.124-.007-.267-.008-.41-.008s-.376.054-.572.27c-.197.216-.75.733-.75 1.79s.767 2.08.874 2.222c.106.142 1.51 2.305 3.657 3.232.51.22.909.352 1.22.45.514.163.982.14 1.352.085.412-.061 1.785-.73 2.037-1.436.252-.705.252-1.312.176-1.437-.076-.126-.277-.202-.579-.354z" />
        </svg>
      </a>
    </PageWrapper>
  );
}
