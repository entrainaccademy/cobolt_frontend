import CafeKitchenEquipment from '../../views/CafeKitchenEquipment';
import JsonLd from '../../components/JsonLd';
import { organization, ORG_ID, WEBSITE_ID } from '../../lib/schema';
import { SITE_URL } from '../../lib/siteConfig';
import { CAFE_FAQS } from './faqs';

const TITLE = 'Cafe Kitchen Equipment, Delivered & Installed Pan-India | Cobolt Machineries';
const DESCRIPTION =
  'Buy cafe kitchen equipment — coffee machines, cooking & refrigeration units, and full kitchen fit-outs. Pan-India delivery, installation & GST invoicing.';
const URL = `${SITE_URL}/cafe-kitchen-equipment`;
const OG_IMAGE = `${SITE_URL}/images/cafe/cafe-kitchen-equipment-hero.webp`;

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'cafe kitchen equipment',
    'commercial cafe kitchen equipment',
    'cafe kitchen equipment in India',
    'coffee shop kitchen equipment',
    'cafe equipment suppliers',
    'commercial cafe equipment',
    'cafe kitchen setup',
    'cafe kitchen equipment manufacturers',
  ],
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1000, height: 750, alt: 'Commercial cafe kitchen equipment from Cobolt Machineries' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const PAGE_ID = `${URL}#webpage`;

const service = (slug, name, description, catalogName, items) => ({
  '@type': 'Service',
  '@id': `${URL}#${slug}`,
  name,
  description,
  url: URL,
  serviceType: name,
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'India' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: catalogName,
    itemListElement: items.map((item) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item },
    })),
  },
});

// Single @graph. The Organization/LocalBusiness reuses the site-wide @id,
// so search engines merge it with the entity defined on the home page.
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': 'WebPage',
      '@id': PAGE_ID,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE, width: 1000, height: 750 },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Cafe Kitchen Equipment', item: URL },
      ],
    },
    service(
      'coffee-beverage-equipment',
      'Coffee & Beverage Equipment',
      'Commercial blenders, ice machines and soft-serve machines for cafe beverage counters, supplied across India.',
      'Coffee & Beverage Equipment',
      ['Commercial blenders', 'Snow ice and ice crushing machines', 'Soft serve ice cream machines']
    ),
    service(
      'cooking-refrigeration',
      'Cooking & Refrigeration',
      'Commercial cooking ranges, deck ovens and refrigeration for cafe kitchens, supplied across India.',
      'Cooking & Refrigeration Equipment',
      ['Cooking ranges with ovens', 'Deck ovens', 'Visi coolers and refrigeration']
    ),
    service(
      'full-kitchen-fit-out',
      'Full Kitchen Fit-Out',
      'Kitchen planning, stainless steel fabrication, equipment supply and delivery for new cafe kitchens across India.',
      'Full Kitchen Fit-Out',
      ['Kitchen layout planning', 'Custom stainless steel fabrication', 'Equipment supply and delivery']
    ),
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: CAFE_FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

export default function CafeKitchenEquipmentPage() {
  return (
    <>
      <JsonLd data={graph} />
      <CafeKitchenEquipment />
    </>
  );
}
