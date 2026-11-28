import Blog from '../../views/Blog';
import JsonLd from '../../components/JsonLd';
import { breadcrumbs, ORG_ID } from '../../lib/schema';
import { SITE_URL } from '../../lib/siteConfig';

export const metadata = {
  title: {
    absolute: 'Commercial Kitchen Equipment in India: 2027 Buying Guide | Cobolt Machineries',
  },
  description:
    'Complete guide to commercial kitchen equipment in India — types, price comparison, FSSAI/BIS compliance, budgeting and setup steps. Get expert guidance today.',
  alternates: {
    canonical: `${SITE_URL}/commercial-kitchen-equipment-complete-buying-guide-2027`,
  },
  openGraph: {
    title: 'Commercial Kitchen Equipment in India: 2027 Buying Guide | Cobolt',
    description:
      'Complete guide to commercial kitchen equipment in India — types, price comparison, FSSAI/BIS compliance, budgeting and setup steps. Get expert guidance today.',
    url: `${SITE_URL}/commercial-kitchen-equipment-complete-buying-guide-2027`,
    type: 'article',
    siteName: 'Cobolt Machineries',
    images: [
      {
        url: '/category/cooking.png',
        width: 1200,
        height: 630,
        alt: 'Commercial Kitchen Equipment in India Buying Guide Cobolt Machineries',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Kitchen Equipment in India: 2027 Buying Guide | Cobolt',
    description:
      'Complete guide to commercial kitchen equipment in India — types, price comparison, FSSAI/BIS compliance, budgeting and setup steps.',
    images: ['/category/cooking.png'],
  },
};

const blogArticleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${SITE_URL}/commercial-kitchen-equipment-complete-buying-guide-2027#article`,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_URL}/commercial-kitchen-equipment-complete-buying-guide-2027`,
  },
  headline: 'Commercial Kitchen Equipment in India: 2027 Complete Buying Guide',
  description:
    'Complete guide to commercial kitchen equipment in India — types, price comparison, FSSAI/BIS compliance, budgeting and setup steps. Get expert guidance today.',
  image: [
    `${SITE_URL}/category/cooking.png`,
    `${SITE_URL}/category/food.png`,
    `${SITE_URL}/category/baking.png`,
  ],
  datePublished: '2026-01-15T09:00:00+05:30',
  dateModified: '2026-11-28T10:00:00+05:30',
  author: {
    '@type': 'Organization',
    name: 'Cobolt Machineries Technical Team',
    url: SITE_URL,
  },
  publisher: {
    '@id': ORG_ID,
  },
  inLanguage: 'en-IN',
};

const blogFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is FSSAI registration required for commercial kitchen equipment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'FSSAI registration or licensing applies to the food business itself, not the equipment directly — but inspectors do check that equipment meets hygiene and food-safety standards (easy-to-clean surfaces, correct storage temperatures, pest-proofing). The license category depends on your business type, turnover, and scale.',
      },
    },
    {
      '@type': 'Question',
      name: 'SS304 vs SS202 stainless steel — which is better for kitchens?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "SS304 contains more nickel and chromium, so it resists corrosion and staining better — it's the standard for food-contact surfaces, sinks, and wet areas. SS202 is cheaper and less corrosion-resistant; it's fine for frames or non-food-contact panels, but not for direct food contact or constantly wet areas.",
      },
    },
    {
      '@type': 'Question',
      name: 'Should I buy standard or custom-built equipment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standard equipment is faster to source, cheaper, and works well for conventional layouts. Custom-built equipment costs more and takes longer to fabricate, but is worth it for irregular spaces, tight footprints, or a menu that needs a non-standard setup.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does commercial kitchen equipment cost in India?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Costs vary widely by category and capacity — a basic range costs a fraction of a combi oven or walk-in cold room. Budget essentials first and add 10–15% contingency for installation and incidental costs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Single-phase or three-phase power — which do I need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Light equipment (small ranges, undercounter fridges, mixers) typically runs on single-phase power. Higher-capacity equipment — large refrigeration compressors, combi ovens, dishwashers, and heavy-duty motors — usually needs three-phase power. Confirm your site's available supply before finalizing equipment, since upgrading the power connection can add significant cost.",
      },
    },
    {
      '@type': 'Question',
      name: 'Can I mix domestic and commercial equipment in my kitchen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Domestic appliances aren't built for continuous commercial use — they lack the duty cycles, build quality, and certifications inspectors look for. Core cooking, refrigeration, and prep equipment should be commercial-grade to hold up under daily peak-hour use and pass food-safety inspection.",
      },
    },
    {
      '@type': 'Question',
      name: 'Do you supply and install equipment outside Kerala?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — we deliver and install pan-India. On-site commissioning is provided across Kerala, with remote support and coordinated installation assistance for projects in other states.',
      },
    },
  ],
};

export default function CommercialKitchenEquipmentGuidePage() {
  return (
    <>
      <JsonLd data={blogArticleSchema} />
      <JsonLd data={blogFaqSchema} />
      <JsonLd data={breadcrumbs([['Home', '/'], ['Commercial Kitchen Equipment 2027 Guide', '/commercial-kitchen-equipment-complete-buying-guide-2027']])} />
      <Blog />
    </>
  );
}
