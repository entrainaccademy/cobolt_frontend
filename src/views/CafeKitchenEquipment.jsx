import Link from 'next/link';
import Image from 'next/image';
import { Check, Ruler, PackageCheck, Wrench } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { CAFE_FAQS } from '../app/cafe-kitchen-equipment/faqs';
import { SITE_CONFIG } from '../lib/siteConfig';

const IMG = '/images/cafe';
const WA_QUOTE = `${SITE_CONFIG.social.whatsapp}?text=${encodeURIComponent(
  'Hello Cobolt Machineries, I would like a quote for cafe kitchen equipment.'
)}`;
const QUOTE = '/contact';

const btn = 'inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded transition-colors duration-200 text-center';
const btnPrimary = `${btn} bg-primary text-white hover:bg-primary-hover`;
const btnOutline = `${btn} border border-text-dark text-text-dark hover:bg-text-dark hover:text-white`;
const wrap = 'max-w-[1200px] mx-auto px-4 sm:px-8';
const tag = 'inline-block text-xs font-bold tracking-wider uppercase text-primary mb-2';

const categories = [
  {
    title: 'Coffee & Beverage Equipment',
    text: 'Commercial blenders, ice and snow-ice machines and soft-serve machines for cafe beverage counters.',
    img: 'cafe-coffee-beverage-equipment.webp',
    alt: 'Commercial blender, snow ice machine and soft serve machine for cafe beverage counters',
    href: '/products/category/food-preparation-machines',
    cta: 'Shop Beverage Equipment',
  },
  {
    title: 'Cooking & Refrigeration',
    text: 'Cooking ranges with ovens, deck ovens, visi coolers and refrigeration for cafe kitchens.',
    img: 'cafe-cooking-refrigeration-equipment.webp',
    alt: 'Commercial cooking range, deck oven and visi cooler display refrigerators for a cafe kitchen',
    href: '/products/category/cooking-equipments',
    cta: 'Shop Cooking Equipment',
    extra: { href: '/products/category/refrigeration-items', label: 'Shop Refrigeration' },
  },
  {
    title: 'Full Kitchen Fit-Out',
    text: 'End-to-end planning, equipment supply and stainless steel fabrication for a new cafe kitchen.',
    img: 'cafe-full-kitchen-fit-out.webp',
    alt: 'Commercial stainless steel kitchen with exhaust hood, cooking line and shelving',
    href: QUOTE,
    cta: 'Get a Fit-Out Quote',
  },
];

const points = [
  ['Manufactured and Sourced with Care', 'Core equipment is manufactured in-house; specialist machines are sourced from established manufacturers.'],
  ['Pan-India Delivery & Installation Support', 'We ship across India and our team supports installation. Confirm scope for your site in your quotation.'],
  ['Tax Invoicing for Business Purchases', 'Every order is supplied against a proper commercial tax invoice for your business records.'],
  ['Custom Stainless Steel Fabrication', 'Work tables, sinks, shelving and counters built to fit your cafe layout.'],
  ['Warranty & After-Sales Support', 'Warranty against manufacturing defects, plus AMC options to keep your kitchen running.'],
];

const services = [
  [Ruler, 'Kitchen Layout Planning', 'Workflow-efficient layouts based on your cafe’s size, menu and expected footfall.'],
  [PackageCheck, 'Equipment Supply & Delivery', 'One vendor for cooking, refrigeration, beverage and stainless steel equipment.'],
  [Wrench, 'Installation & Handover', 'Installation support and testing before your kitchen goes live.'],
];

const steps = [
  ['Browse or Enquire', 'Shop by category, or share your cafe’s requirements for a fit-out.'],
  ['Get Your Quote', 'Transparent pricing with a tax invoice, shared with you directly.'],
  ['Pan-India Delivery', 'Equipment shipped to your location anywhere in India.'],
  ['Ongoing Support', 'Warranty coverage and AMC service once you are up and running.'],
];

const stats = [
  ['6+', 'Years in Business'],
  ['3000+', 'Customers Served'],
  ['All India', 'Delivery'],
  ['SS304 / SS202', 'In-House Stainless Steel'],
];

export default function CafeKitchenEquipment() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className={`${wrap} pt-28 sm:pt-36 pb-12 flex flex-wrap gap-10 lg:gap-12 items-center`}>
        <div className="flex-[1_1_460px] min-w-0">
          <p className="text-xs font-bold tracking-wider uppercase text-primary mb-3">Pan-India delivery &amp; installation support</p>
          <h1 className="font-display font-bold text-xl sm:text-2xl lg:text-4xl leading-tight text-text-dark mb-4">
            Cafe Kitchen Equipment, Delivered & Installed Anywhere in India
          </h1>
          <p className="text-base text-text-light max-w-[520px] mb-6">
            Commercial cafe equipment for coffee shops and cafes: cooking, refrigeration, beverage counters and complete kitchen setups, from a manufacturer and supplier based in Manjeri, Kerala.
          </p>
          <div className="flex flex-wrap gap-3.5 mb-6">
            <Link href="#categories" className={btnPrimary}>Shop Cafe Equipment</Link>
            <Link href={QUOTE} className={btnOutline}>Get a Free Fit-Out Quote</Link>
          </div>
          <ul className="flex flex-wrap gap-y-1 text-sm text-text-light divide-x divide-bg-border [&>li]:pr-4 [&>li:not(:first-child)]:pl-4 [&>li:last-child]:pr-0">
            {['Pan-India Delivery', 'Tax Invoice', 'Installation Support', 'Warranty & AMC'].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="flex-[1_1_380px] min-w-[280px]">
          <Image
            src={`${IMG}/cafe-kitchen-equipment-hero.webp`}
            alt="Commercial cafe beverage counter with coffee brewing machines, stainless steel equipment and serving accessories"
            width={1000}
            height={750}
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 560px"
            className="w-full h-auto aspect-[4/3] object-cover rounded-md"
          />
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className={`${wrap} py-12 sm:py-14 scroll-mt-24`}>
        <div className="max-w-[640px] mx-auto mb-10 text-center">
          <span className={tag}>Shop by Category</span>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-text-dark mb-2">Everything You Need to Equip Your Cafe</h2>
          <p className="text-text-light">Browse by category or get a complete kitchen fit-out quote for a new cafe build-out.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((c) => (
            <div key={c.title} className="group bg-white border border-bg-border rounded p-5 flex flex-col hover:border-slate-300 transition-colors duration-200">
              <Link href={c.href} className="block overflow-hidden rounded mb-4">
                <Image src={`${IMG}/${c.img}`} alt={c.alt} width={800} height={600} loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" className="w-full h-auto aspect-[4/3] object-cover" />
              </Link>
              <h3 className="font-display font-bold text-lg text-text-dark mb-2">{c.title}</h3>
              <p className="text-sm text-text-light mb-4">{c.text}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1">
                <Link href={c.href} className="text-sm font-bold text-primary hover:text-primary-hover">{c.cta} →</Link>
                {c.extra && <Link href={c.extra.href} className="text-sm font-bold text-primary hover:text-primary-hover">{c.extra.label} →</Link>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="bg-bg-section py-12 sm:py-14 scroll-mt-24">
        <div className={`${wrap} flex flex-wrap gap-10 lg:gap-12 items-center`}>
          <div className="flex-[1_1_380px] min-w-[280px]">
            <Image src={`${IMG}/cafe-kitchen-installation-team.webp`} alt="Professional commercial kitchen with stainless steel equipment set up for a working food business" width={800} height={600} loading="lazy" sizes="(max-width: 768px) 100vw, 520px" className="w-full h-auto aspect-[4/3] object-cover rounded-md" />
          </div>
          <div className="flex-[1_1_460px] min-w-0">
            <span className={tag}>Why Buy From Us</span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-text-dark mb-6">Cafe Kitchen Equipment Manufacturer and Supplier for India</h2>
            {points.map(([t, d]) => (
              <div key={t} className="flex gap-3 mb-4">
                <Check className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-[15.5px] text-text-dark">{t}</h3>
                  <p className="text-sm text-text-light mt-1">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fit-out */}
      <section id="fitout" className={`${wrap} py-12 sm:py-14 scroll-mt-24`}>
        <div className="max-w-[640px] mx-auto mb-10 text-center">
          <span className={tag}>Full Kitchen Fit-Out</span>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-text-dark mb-2">Opening a New Cafe? We’ll Equip the Whole Kitchen</h2>
          <p className="text-text-light">From layout planning to final installation, our fit-out service handles equipment selection, delivery and setup so your kitchen is ready to operate from day one.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(([Icon, t, d]) => (
            <div key={t} className="bg-white border border-bg-border rounded p-5 hover:border-slate-300 transition-colors duration-200">
              <Icon className="w-6 h-6 text-primary mb-3" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display font-bold text-lg text-text-dark mb-2">{t}</h3>
              <p className="text-sm text-text-light">{d}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-9">
          <Link href={QUOTE} className={`${btn} bg-text-dark text-white hover:bg-black`}>Get a Free Fit-Out Quote</Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-text-dark text-white py-12 sm:py-14">
        <div className={wrap}>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-center mb-10 text-white">How It Works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 list-none p-0">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4 lg:block lg:text-center">
                <div className="w-9 h-9 shrink-0 rounded-full bg-primary flex items-center justify-center font-bold text-sm lg:mx-auto lg:mb-3">{i + 1}</div>
                <div>
                <h3 className="font-display font-bold text-[15px] text-white mb-1">{t}</h3>
                <p className="text-[13px] text-slate-300">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stats */}
      <section className={`${wrap} py-12 sm:py-14`}>
        <div className="max-w-[640px] mx-auto mb-9 text-center">
          <span className={tag}>Why Cafe Owners Trust Us</span>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-text-dark">Our Track Record</h2>
        </div>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map(([n, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="font-display font-bold text-2xl text-text-dark">{n}</dd>
              <dd className="text-[13px] text-text-light mt-1">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[800px] mx-auto px-4 sm:px-8 pb-14 scroll-mt-24">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-text-dark text-center mb-9">Frequently Asked Questions</h2>
        {CAFE_FAQS.map(({ q, a }) => (
          <div key={q} tabIndex={0} className="group py-4 border-b border-bg-border last:border-b-0 cursor-pointer outline-none focus-visible:bg-bg-section">
            <h3 className="flex items-start justify-between gap-4 font-display font-bold text-base text-text-dark group-hover:text-primary group-focus-within:text-primary transition-colors duration-200">
              <span>{q}</span>
              <span aria-hidden="true" className="text-xl leading-none text-text-light transition-transform duration-200 group-hover:rotate-45 group-focus-within:rotate-45">+</span>
            </h3>
            <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
              <p className="overflow-hidden text-sm text-text-light pr-8 mt-0 group-hover:mt-2 group-focus-within:mt-2">{a}</p>
            </div>
          </div>
        ))}
        <p className="text-sm text-text-light mt-4">
          Browse all <Link href="/products" className="text-primary underline">commercial kitchen equipment</Link>, read about our <Link href="/services/consulting" className="text-primary underline">kitchen planning and design</Link> service, or <Link href="/contact" className="text-primary underline">contact us</Link> with your requirements. Related policies: <Link href="/warranty-policy" className="text-primary underline">warranty</Link>, <Link href="/shipping-policy" className="text-primary underline">shipping</Link> and <Link href="/return-refund-policy" className="text-primary underline">returns and refunds</Link>.
        </p>
      </section>

      {/* Final CTA */}
      <section className="bg-primary text-white text-center py-12 sm:py-14">
        <div className="max-w-[800px] mx-auto px-4 sm:px-8">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-3.5">Ready to Equip Your Cafe?</h2>
          <p className="text-red-50 mb-7">Shop equipment by category, or get a free consultation for a complete kitchen fit-out — delivered anywhere in India.</p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link href="/products" className={`${btn} bg-white text-primary hover:bg-red-50 font-semibold`}>Shop Cafe Equipment</Link>
            <a href={WA_QUOTE} target="_blank" rel="noopener noreferrer" className={`${btn} border border-white text-white hover:bg-white hover:text-primary`}>Talk to an Expert</a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
