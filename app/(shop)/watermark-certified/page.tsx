import type { Metadata } from 'next';
import Link from 'next/link';
import { Info } from 'lucide-react';
import { CategoryHero } from '@/components/category/CategoryHero';
import { getProducts } from '@/lib/shopify/queries/getProducts';
import { CategoryView } from '@/components/category/CategoryView';
import { CategorySeoCopy } from '@/components/category/CategoryHero';
import { JsonLdScript } from '@/lib/seo/JsonLdScript';
import { breadcrumbSchema, collectionSchema } from '@/lib/seo/jsonld';

// Shopify products are tagged with `cert:watermark`. The colon makes
// the tag look like a field separator to Shopify search, so the value
// has to be quoted; `tag:watermark` (no colon) is included as a
// fallback for any products tagged with the plain form.
const WATERMARK_QUERY = 'tag:watermark OR tag:"cert:watermark"';
const PAGE_SIZE = 48;
const PATH = '/watermark-certified';
const TITLE = 'WaterMark Certified Products';
const INTRO =
  'Browse products with active, model-level WaterMark records. Licence details are shown on each product page. Confirm the exact supplied model, certification scope and applicable installation requirements before installation.';

export const metadata: Metadata = {
  title: `${TITLE} | Australian Mains-Connected Water Filtration`,
  description:
    'Browse products with verified WaterMark model records, licence numbers and applicable product standards.',
  alternates: { canonical: PATH },
};

export default async function WatermarkCertifiedPage() {
  const page = await getProducts({ query: WATERMARK_QUERY, first: PAGE_SIZE });
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: TITLE, path: PATH },
  ];

  return (
    <>
      <JsonLdScript
        data={[
          collectionSchema(TITLE, PATH, INTRO),
          breadcrumbSchema(breadcrumbs),
        ]}
      />
      <CategoryHero title={TITLE} intro={INTRO} categorySlug="watermark-certified" subcategories={[]} />
      <div>
        <CategoryView
          initialProducts={page.products}
          initialPageInfo={page.pageInfo}
          query={WATERMARK_QUERY}
          categorySlug="watermark-certified"
          pageSize={PAGE_SIZE}
        />
      </div>
      <CategorySeoCopy title={TITLE} intro={INTRO} />
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div
            role="note"
            className="mt-6 flex gap-3 rounded-md border border-black/15 bg-black/[0.03] p-4 text-sm text-black/75"
          >
            <Info
              className="h-5 w-5 shrink-0 text-[var(--color-wmk-red)]"
              aria-hidden="true"
            />
            <p>
              Certification requirements depend on the exact product and installation. Do not infer an exemption from the water source, the product location or the absence of a licence number. Ask a licensed plumber.{' '}
              <Link
                href="/help/watermark-certification-explained/"
                className="font-medium underline underline-offset-4 hover:text-black"
              >
                Read our full WaterMark policy
              </Link>{' '}
              to understand how to tell them apart.
            </p>
          </div>
      </div>
    </>
  );
}
