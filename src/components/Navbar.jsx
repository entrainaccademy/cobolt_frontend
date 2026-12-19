'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  MapPin,
  Youtube,
  Facebook,
  Instagram,
  Mail,
  Shield,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

import blacklogo from '../assets/blacklogotr.webp';

const productCategories = [
  {
    name: 'Food Preparation Machines',
    slug: 'food-preparation-machines',
  },
  {
    name: 'Refrigeration Items',
    slug: 'refrigeration-items',
  },
  {
    name: 'Baking Equipments',
    slug: 'baking-equipments',
  },
  {
    name: 'Cooking Equipments',
    slug: 'cooking-equipments',
  },
  {
    name: 'Stainless Steel Fabrications',
    slug: 'stainless-steel-fabrications',
  },
  {
    name: 'Industrial And Food Service',
    slug: 'industrial-and-food-service',
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsHovered, setIsProductsHovered] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const productsTimeoutRef = useRef(null);
  const pathname = usePathname();

  const handleMouseEnterProducts = () => {
    if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    setIsProductsHovered(true);
  };

  const handleMouseLeaveProducts = () => {
    productsTimeoutRef.current = setTimeout(() => {
      setIsProductsHovered(false);
    }, 180);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu & hover popups when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProductsHovered(false);
  }, [pathname]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (productsTimeoutRef.current) clearTimeout(productsTimeoutRef.current);
    };
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  // Hide public navbar on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    // { name: 'Shop', path: '/products' },
    { name: 'Products', path: '/#categories' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/commercial-kitchen-equipment-complete-buying-guide-2027' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <div className="print:hidden">
      {/* Top Info Bar (Desktop Only) */}
      <div className="hidden md:block w-full bg-slate-50/80 backdrop-blur-sm border-b border-slate-100 py-2.5 text-xs relative z-50">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link href="/contact?loc=veepoor" className="flex items-center gap-2 hover:text-accent transition-colors text-slate-600 font-sans">
              <MapPin className="w-3.5 h-3.2 text-[#DE1D3A]" />
              <span className="text-xs font-semibold text-slate-700"> Veemboor, Manjeri, Kerala</span>
            </Link>
            <a
              href="mailto:coboltmachineries@gmail.com?subject=Enquiry&body=Hello COBOLT Machineries,"
              className="flex items-center gap-2 hover:text-accent transition-colors text-slate-600 font-sans"
            >
              <Mail className="w-3.5 h-3.5 text-[#DE1D3A]" />
              <span className="text-xs font-semibold text-slate-700">coboltmachineries@gmail.com</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <a
                href="https://www.youtube.com/@coboltmachineries"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent text-slate-400 hover:scale-105 transition-all duration-200"
                aria-label="YouTube"
              >
                <Youtube className="w-3.5 h-3.5 text-[#DE1D3A]" />
              </a>
              <a
                href="https://www.facebook.com/people/Cobolt-Machineries/pfbid0gxTrWUxQHVPqtLuogLtgoc1uMcM2FDJkFQueQfYoxopVvW3wzneqV2bq1EBBWsRFl/?mibextid=ZbWKwL"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent text-slate-400 hover:scale-105 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3 text-[#DE1D3A]" />
              </a>
              <a
                href="https://www.instagram.com/coboltmachineries"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent text-slate-400 hover:scale-105 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3 text-[#DE1D3A]" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="tel:+919061782023"
              className="flex items-center gap-2 text-sm font-sora font-semibold tracking-wider text-slate-800 hover:text-[#DE1D3A] transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#DE1D3A]" />
              <span>+91 9061782023</span>
            </a>
          </div>
        </div> 
      </div>

      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'top-0.5 px-0'
            : 'top-5 sm:top-14 px-4 sm:px-6 lg:px-8'
        }`}
      >
        <div
          className={`mx-auto w-full transition-all duration-500 ease-in-out ${
            isScrolled
              ? 'max-w-none rounded-none bg-white/90 backdrop-blur-lg shadow-[0_4px_25px_rgba(15,23,42,0.06)] border-b border-slate-100 py-3 px-4 sm:px-6 lg:px-8'
              : 'max-w-7xl rounded-2xl bg-white/30 md:bg-white/40 backdrop-blur-lg border-red-900/40 shadow-[0_8px_30px_rgba(15,23,42,0.04)] py-4 px-6 md:px-8'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo Brand Block */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center group gap-2">
                <Image
                  className="h-8 md:h-15 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  src={blacklogo}
                  alt="Cobolt Machineries Logo"
                  width={600}
                  height={178}
                  sizes="(max-width: 768px) 115px, 202px"
                />
              </Link>
            </div>

            {/* Navigation links (Desktop) */}
            <div className="hidden md:flex items-center gap-1.5 lg:gap-2">
              {navLinks.map((link) => {
                const isActive =
                  link.name === 'Products'
                    ? pathname.startsWith('/products/category') || pathname.startsWith('/products/')
                    : link.name === 'Blog'
                    ? pathname === '/commercial-kitchen-equipment-complete-buying-guide-2027' || pathname === '/blog'
                    : pathname === link.path;

                // Products link with category popup dropdown
                if (link.name === 'Products') {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={handleMouseEnterProducts}
                      onMouseLeave={handleMouseLeaveProducts}
                    >
                      <Link
                        href={link.path}
                        onClick={(e) => {
                          setIsProductsHovered(false);
                          if (pathname === '/') {
                            e.preventDefault();
                            const el = document.getElementById('categories');
                            if (el) {
                              el.scrollIntoView({ behavior: 'smooth' });
                            }
                          }
                        }}
                        className={`px-4 py-2 text-[13px] font-sans font-medium uppercase tracking-wider transition-all duration-300 relative group flex items-center gap-1 cursor-pointer ${
                          isActive || isProductsHovered
                            ? 'text-[#DE1D3A] font-semibold'
                            : 'text-slate-800 hover:text-[#DE1D3A] font-medium'
                        }`}
                      >
                        <span className="relative block">
                          <span className="relative z-10 flex items-center gap-1 transition-transform duration-300 group-hover:-translate-y-[2px]">
                            {link.name}
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                isProductsHovered
                                  ? 'rotate-180 text-[#DE1D3A]'
                                  : 'text-slate-400 group-hover:text-[#DE1D3A]'
                              }`}
                            />
                          </span>
                          <span
                            className={`absolute -bottom-1 left-0 h-[2px] bg-[#DE1D3A] transition-all duration-300 ease-out ${
                              isActive
                                ? 'w-full opacity-100'
                                : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                            }`}
                          />
                        </span>
                      </Link>

                      {/* Categories Dropdown Popup */}
                      {isProductsHovered && (
                        <div
                          className="absolute top-full -left-28 lg:-left-24 pt-3.5 w-[520px] lg:w-[560px] z-50 animate-fade-in"
                          onMouseEnter={handleMouseEnterProducts}
                          onMouseLeave={handleMouseLeaveProducts}
                        >
                          <div className="bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.16)] p-3.5 text-left ring-1 ring-black/[0.04]">
                            {/* 2-Column Categories Grid */}
                            <div className="grid grid-cols-2 gap-1.5">
                              {productCategories.map((cat) => (
                                <Link
                                  key={cat.slug}
                                  href={`/products/category/${cat.slug}`}
                                  onClick={() => setIsProductsHovered(false)}
                                  className="group/item flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-red-50/80 transition-all duration-200 text-slate-700 hover:text-[#DE1D3A]"
                                >
                                  <span className="font-display font-medium text-[13px] transition-colors truncate">
                                    {cat.name}
                                  </span>
                                  <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 text-[#DE1D3A] flex-shrink-0 ml-1" />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`px-4 py-2 text-[13px] font-sans font-medium uppercase tracking-wider transition-all duration-300 relative group block ${
                      isActive
                        ? 'text-[#DE1D3A] font-semibold'
                        : 'text-slate-800 hover:text-[#DE1D3A] font-medium'
                    }`}
                  >
                    <span className="relative block">
                      <span className="relative z-10 block transition-transform duration-300 group-hover:-translate-y-[2px]">
                        {link.name}
                      </span>
                      <span
                        className={`absolute -bottom-1 left-0 h-[2px] bg-[#DE1D3A] transition-all duration-300 ease-out ${
                          isActive
                            ? 'w-full opacity-100'
                            : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Action CTA Block (Desktop) */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/contact"
                className="relative group overflow-hidden px-6 py-2.5 rounded-full bg-[#DE1D3A] text-white font-poppins font-semibold text-xs uppercase tracking-wider shadow-lg shadow-[#DE1D3A]/25 hover:shadow-[#DE1D3A]/40 hover:bg-[#c51831] hover:-translate-y-0.5 transition-all duration-300 ease-out active:translate-y-0 text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-1.5">
                  Get Quote
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>

                <span className="absolute inset-0 bg-[#c51831] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>

            {/* Mobile Actions: Hamburger */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-full text-slate-700 hover:text-[#DE1D3A] hover:bg-slate-100/80 focus:outline-none transition-all duration-200"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="block text-[#DE1D3A] h-5.5 w-5.5" />
                ) : (
                  <Menu className="block text-[#DE1D3A] h-5.5 w-5.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden transition-opacity duration-300 animate-fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Screen Mobile Overlay Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[400px] bg-white border-l border-slate-100 md:hidden transition-all duration-500 ease-in-out transform flex flex-col justify-between p-8 pt-24 shadow-2xl ${
          isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        {/* Close Button in drawer */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-6 right-6 p-2 rounded-full text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-all duration-200"
          aria-label="Close menu"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Large Links List */}
        <div className="space-y-2 text-left relative z-10 flex-grow mt-6 overflow-y-auto">
          {navLinks.map((link, idx) => {
            const isActive =
              link.name === 'Products'
                ? pathname.startsWith('/products/category') || pathname.startsWith('/products/')
                : link.name === 'Blog'
                ? pathname === '/commercial-kitchen-equipment-complete-buying-guide-2027' || pathname === '/blog'
                : pathname === link.path;

            // Mobile Products with Collapsible Categories
            if (link.name === 'Products') {
              return (
                <div
                  key={link.name}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                  className={`transform transition-all duration-300 ${
                    isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <button
                      type="button"
                      onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                      className={`flex-grow text-left py-3.5 px-4 text-xs font-poppins font-bold uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'text-[#DE1D3A] bg-[#DE1D3A]/10 border-l-4 border-[#DE1D3A] pl-5'
                          : 'text-slate-700 hover:text-[#DE1D3A] hover:bg-slate-50'
                      }`}
                    >
                      {link.name}
                    </button>
                    <button
                      onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                      className="p-3 text-slate-500 hover:text-[#DE1D3A] transition-colors cursor-pointer"
                      aria-label="Toggle categories"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isMobileProductsOpen ? 'rotate-180 text-[#DE1D3A]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isMobileProductsOpen && (
                    <div className="ml-4 pl-3 border-l-2 border-red-100 space-y-1 mt-1 mb-2">
                      {productCategories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products/category/${cat.slug}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2 px-3 text-[12px] font-medium text-slate-600 hover:text-[#DE1D3A] hover:bg-red-50/60 rounded-lg transition-colors truncate"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div
                key={link.name}
                style={{ transitionDelay: `${idx * 40}ms` }}
                className={`transform transition-all duration-300 ${
                  isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                }`}
              >
                <Link
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-3.5 px-4 text-xs font-poppins font-bold uppercase tracking-widest rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'text-[#DE1D3A] bg-[#DE1D3A]/10 border-l-4 border-[#DE1D3A] pl-5'
                      : 'text-slate-700 hover:text-[#DE1D3A] hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Mobile Info Footer */}
        <div
          className={`space-y-6 border-t border-slate-100 pt-6 text-left relative z-10 transform transition-all duration-500 delay-200 ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                24/7 Hotline Support
              </span>
              <a
                href="tel:+919061782023"
                className="block text-sm font-sora font-semibold tracking-wider text-slate-800 hover:text-[#DE1D3A] transition-colors duration-200"
              >
                +91 9061782023
              </a>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Branch Facility
              </span>
              <div className="flex flex-col gap-2 text-xs text-slate-600">
                <Link href="/contact?loc=veepoor" className="hover:text-[#DE1D3A] transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#DE1D3A] flex-shrink-0" />
                  <span>Veemboor, Manjeri, Kerala</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/contact"
              className="w-full flex items-center justify-center px-6 py-3.5 bg-gradient-to-r from-[#DE1D3A] to-[#F04A63] hover:from-[#C91834] hover:to-[#DE1D3A] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-lg shadow-[#DE1D3A]/30 hover:shadow-xl hover:shadow-[#DE1D3A]/40 hover:scale-[1.02] text-center"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>

            {/* <Link
              href="/admin"
              className="w-full flex items-center justify-center gap-2 py-3 border border-slate-200 text-slate-700 hover:text-[#DE1D3A] hover:border-[#DE1D3A] text-xs font-bold uppercase tracking-widest rounded-xl transition-all bg-slate-50 hover:bg-white text-center"
            >
              <Shield className="w-4 h-4 text-[#DE1D3A]" />
              <span>Admin Portal</span>
            </Link> */}
          </div>

          {/* Social Icons for Mobile */}
          <div className="flex justify-center gap-6 pt-2 border-t border-slate-100 mt-2">
            <a
              href="https://www.youtube.com/@coboltmachineries"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-accent transition-colors duration-200"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://www.facebook.com/people/Cobolt-Machineries/pfbid0gxTrWUxQHVPqtLuogLtgoc1uMcM2FDJkFQueQfYoxopVvW3wzneqV2bq1EBBWsRFl/?mibextid=ZbWKwL"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-accent transition-colors duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/coboltmachineries"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-accent transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:coboltmachineries@gmail.com"
              className="text-slate-400 hover:text-accent transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons (Fixed Bottom-Right, Flex Column) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-center">
        {/* Call Button (Visible on mobile/tablet, hidden on laptop/desktop) */}
        <a
          href="tel:+919061782023"
          className="lg:hidden w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-[#DE1D3A] to-[#B7152D] text-white rounded-full shadow-2xl shadow-[#DE1D3A]/35 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
          aria-label="Call +91 9061782023"
          title="Call Us"
        >
          <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919061782023"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-2xl shadow-[#25D366]/35 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12.004 0C5.378 0 0 5.378 0 12.004c0 2.115.549 4.18 1.597 6.009L.057 24l6.163-1.619c1.77.962 3.766 1.468 5.78 1.468 6.626 0 12.004-5.378 12.004-12.004C24.004 5.378 18.626 0 12.004 0zm0 22.015c-1.804 0-3.578-.485-5.127-1.402l-.367-.218-3.805 1.002.998-3.662-.24-.383a9.96 9.96 0 01-1.528-5.348c0-5.518 4.49-10.008 10.008-10.008 5.518 0 10.008 4.49 10.008 10.008-.002 5.522-4.492 10.012-10.008 10.012zm5.496-7.502c-.302-.152-1.785-.881-2.062-.981-.277-.101-.48-.152-.68.152-.201.303-.781.982-.957 1.183-.176.201-.353.227-.655.076-1.205-.603-2.072-1.054-2.898-2.47-.197-.339.197-.315.565-1.05.06-.121.03-.227-.015-.328-.045-.101-.48-1.153-.658-1.58-.173-.418-.348-.362-.48-.369-.124-.007-.267-.008-.41-.008s-.376.054-.572.27c-.197.216-.75.733-.75 1.79s.767 2.08.874 2.222c.106.142 1.51 2.305 3.657 3.232.51.22.909.352 1.22.45.514.163.982.14 1.352.085.412-.061 1.785-.73 2.037-1.436.252-.705.252-1.312.176-1.437-.076-.126-.277-.202-.579-.354z" />
          </svg>
        </a>
      </div>
    </div>
  );
}