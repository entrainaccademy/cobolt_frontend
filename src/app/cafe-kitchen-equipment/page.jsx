import CafeKitchenEquipment from '../../views/CafeKitchenEquipment';
import JsonLd from '../../components/JsonLd';
import { organization, breadcrumbs } from '../../lib/schema';
import { SITE_URL } from '../../lib/siteConfig';
import { CAFE_FAQS } from './faqs';

const TITLE = 'Cafe Kitchen Equipment in India | Cobolt Machineries';
const DESCRIPTION =
  'Explore commercial cafe kitchen equipment from Cobolt Machineries. Coffee machines, cooking equipment, refrigeration and complete cafe kitchen setup solutions across India.';
const URL = `${SITE_URL}/cafe-kitchen-equipment`;
const OG_IMAGE = `${SITE_URL}/images/cafe/cafe-kitchen-equipment-hero.webp`;

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'cafe kitchen equipment',
    'commercial cafe kitchen equipment',
    'coffee shop kitchen equipment',
    'cafe equipment suppliers in India',
    'cafe kitchen setup',
    'commercial coffee shop equipment',
    'complete cafe kitchen solutions',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1000, height: 750, alt: 'Commercial cafe kitchen equipment from Cobolt Machineries' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CAFE_FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${URL}#webpage`,
  url: URL,
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: 'en-IN',
  primaryImageOfPage: OG_IMAGE,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
};

export default function CafeKitchenEquipmentPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [organization] }} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          ['Cafe Kitchen Equipment', '/cafe-kitchen-equipment'],
        ])}
      />
      <CafeKitchenEquipment />
    </>
  );
}
