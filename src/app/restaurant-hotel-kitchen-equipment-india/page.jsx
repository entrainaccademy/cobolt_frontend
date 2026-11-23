import RestaurantHotelLanding from '../../views/RestaurantHotelLanding';
import JsonLd from '../../components/JsonLd';
import { organization, breadcrumbs } from '../../lib/schema';
import { SITE_URL } from '../../lib/siteConfig';

export const metadata = {
  title: 'Restaurant & Hotel Kitchen Equipment Manufacturer and Supplier in India | Cobolt',
  description:
    'Discover high-quality restaurant and hotel kitchen equipment from Cobolt Machineries. Explore commercial fryers, deck ovens, food mixers and customized kitchen solutions.',
  alternates: {
    canonical: `${SITE_URL}/restaurant-hotel-kitchen-equipment-india`,
  },
  openGraph: {
    title: 'Restaurant & Hotel Kitchen Equipment Manufacturer and Supplier in India | Cobolt',
    description:
      'Discover high-quality restaurant and hotel kitchen equipment from Cobolt Machineries. Explore commercial fryers, deck ovens, food mixers and customized kitchen solutions.',
    url: `${SITE_URL}/restaurant-hotel-kitchen-equipment-india`,
    type: 'website',
    images: [
      {
        url: '/blacklogotr.png',
        width: 1200,
        height: 630,
        alt: 'Restaurant and Hotel Kitchen Equipment Manufacturer & Supplier in India | Cobolt Machineries',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Restaurant & Hotel Kitchen Equipment Manufacturer and Supplier in India | Cobolt',
    description:
      'Discover high-quality restaurant and hotel kitchen equipment from Cobolt Machineries. Explore commercial fryers, deck ovens, food mixers and customized kitchen solutions.',
    images: ['/blacklogotr.png'],
  },
};

const landingFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What restaurant kitchen equipment does Cobolt Machineries offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cobolt Machineries offers a range of commercial kitchen equipment, including cooking equipment, commercial fryers, baking ovens, food preparation machines, mixers, and stainless steel kitchen equipment. Product availability and specifications depend on the selected model and business requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I choose the right kitchen equipment for my restaurant?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Start by considering your restaurant's menu, kitchen size, daily order volume, and available budget. Check equipment capacity, dimensions, power requirements, materials, and maintenance needs. Cobolt Machineries can help you explore suitable equipment options based on your kitchen requirements.",
      },
    },
    {
      '@type': 'Question',
      name: 'Does Cobolt Machineries provide kitchen equipment for hotels, cafés, and cloud kitchens?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Cobolt Machineries supplies commercial kitchen equipment suitable for different food businesses, including restaurants, hotels, cafés, bakeries, and cloud kitchens. Equipment selection depends on the menu, available space, and expected production capacity.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I order customized stainless steel kitchen equipment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Cobolt Machineries offers custom stainless steel fabrication for commercial kitchens, including preparation tables, sinks, storage racks, counters, and other kitchen fixtures. Customization depends on the required dimensions, design, material specifications, and intended application.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the price of restaurant kitchen equipment in India?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Restaurant kitchen equipment prices vary depending on equipment type, size, capacity, material, brand, and technical specifications. A small restaurant may require fewer machines than a large commercial kitchen. Contact Cobolt Machineries with your equipment list or kitchen requirements to request a quotation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Cobolt Machineries provide commercial kitchen planning and layout support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Cobolt Machineries offers kitchen planning and engineering consulting services. These can help businesses evaluate equipment placement, kitchen workflow, available space, and utility requirements before purchasing or installing commercial kitchen equipment.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Cobolt Machineries deliver commercial kitchen equipment across India?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cobolt Machineries is based in Manjeri, Malappuram, Kerala, and offers equipment delivery across India. Delivery availability, transportation charges, and estimated timelines depend on the equipment, order size, and destination. Confirm these details when requesting a quotation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Cobolt Machineries provide installation support for kitchen equipment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cobolt Machineries offers equipment-related technical and engineering support. Installation requirements depend on the machine, site conditions, and utilities such as electricity, gas, water, and drainage. Customers should confirm installation scope and any additional charges before placing an order.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Cobolt Machineries offer warranty and after-sales maintenance services?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cobolt Machineries provides warranty information and equipment maintenance services, including annual maintenance contract (AMC) options. Warranty coverage, spare-parts availability, service eligibility, and maintenance charges vary by product and agreement. Review the applicable terms before purchasing.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I request a quotation for restaurant kitchen equipment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can contact Cobolt Machineries at +91 9061782023 to request a quotation. Share the equipment name or model, required quantity, kitchen location, and any customization requirements. Providing your restaurant menu, kitchen dimensions, or equipment list can also help the team understand your needs and prepare a more relevant quotation.',
      },
    },
  ],
};

export default function RestaurantHotelKitchenEquipmentIndiaPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [organization],
        }}
      />
      <JsonLd data={landingFaqSchema} />
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          [
            'Restaurant & Hotel Kitchen Equipment India',
            '/restaurant-hotel-kitchen-equipment-india',
          ],
        ])}
      />
      <RestaurantHotelLanding />
    </>
  );
}
