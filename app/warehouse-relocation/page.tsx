import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '@/content/business-info';
import { JsonLdScript } from '@/lib/seo/JsonLdScript';
import { breadcrumbSchema } from '@/lib/seo/jsonld';
import { getProductByHandle } from '@/lib/shopify/queries/getProductByHandle';
import styles from './warehouse-hero.module.css';

const PATH = '/warehouse-relocation';
const HANDLE = 'wm-3-stages-20-x-4-5-triple-big-blue-whole-house-water-filter-system';
const PRODUCT_PATH = '/water-filters/whole-house/' + HANDLE;
const IMAGE_FALLBACK = 'https://cdn.shopify.com/s/files/1/0984/4693/4337/files/stainless-steel-whole-house-water-filter-front-view.png?v=1794258886';

export const metadata: Metadata = {
  title: 'Warehouse relocation to Charmhaven NSW',
  description: "Enviro Aqua is moving to 7/8 O'Hart Close, Charmhaven NSW 2263. Read our warehouse relocation announcement and find out when our new location will open.",
  alternates: { canonical: PATH },
  robots: { index: true, follow: true },
  openGraph: {
    images: [{ url: '/campaigns/charmhaven-warehouse.webp', width: 1600, height: 900, alt: 'Illustration of the new Enviro Aqua warehouse in Charmhaven' }],
  },
};

export const dynamic = 'force-dynamic';

export default async function WarehouseRelocationPage() {
  const product = await getProductByHandle(HANDLE).catch(() => null);
  const variant = product?.variants.find((item) => item.sku === 'EA-WF-WH-3S-03');
  const offerActive = !!variant?.availableForSale &&
    variant.price.currencyCode === 'AUD' &&
    Number(variant.price.amount) === 999 &&
    variant.compareAtPrice?.currencyCode === 'AUD' &&
    Number(variant.compareAtPrice.amount) === 1299;
  const image = product?.featuredImage?.url || IMAGE_FALLBACK;

  return (
    <>
      <JsonLdScript data={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Warehouse relocation', path: PATH },
      ])} />
      <article className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <header className="grid items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div>
            <Link href="/about" className="text-sm font-medium text-neutral-600 hover:text-brand-blue">About Enviro Aqua</Link>
            <h1 className="mt-5 text-[clamp(2.7rem,5vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-neutral-900">
              We're moving to a bigger warehouse in Charmhaven.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
              As Enviro Aqua grows, so does our need for space. We're relocating to a larger warehouse to support our water filtration business and make room for more stock.
            </p>
          </div>
          <figure className={styles.warehouseVisual}>
            <div className={styles.atmosphere} aria-hidden="true" />
            <div className={styles.contours} aria-hidden="true" />
            <div className={styles.groundShadow} aria-hidden="true" />
            <Image
              src="/campaigns/charmhaven-warehouse.webp"
              alt="Architectural illustration of Enviro Aqua's new warehouse at 7/8 O'Hart Close, Charmhaven NSW"
              width={1600}
              height={900}
              sizes="(min-width: 1152px) 600px, (min-width: 1024px) 52vw, 100vw"
              priority
              className={styles.building}
            />
          </figure>
        </header>

        <section aria-labelledby="new-address" className="mt-12 grid gap-8 border-t border-neutral-200 pt-10 sm:mt-16 sm:grid-cols-2 sm:gap-12">
          <div>
            <h2 id="new-address" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">Our new location</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">We look forward to welcoming you to our new location on the Central Coast.</p>
            <address className="mt-5 text-xl font-semibold leading-snug tracking-tight text-neutral-900 not-italic sm:text-2xl">
              7/8 O&apos;Hart Close<br />
              Charmhaven NSW 2263
            </address>
            <p className="mt-4 text-sm font-semibold text-neutral-700">Opening date to be announced</p>
            <p className="mt-2 text-base leading-relaxed text-neutral-600">We expect to complete our move before the second week of January 2027. We'll confirm the opening date for showroom visits and collections soon.</p>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">Please contact our team before travelling for showroom visits or click &amp; collect during the relocation.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">We're here to help</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">For product advice, existing orders or collection arrangements, contact our team.</p>
            <div className="mt-4 flex flex-col items-start gap-2">
              <a className="text-lg font-semibold text-brand-blue hover:underline" href={`tel:${BUSINESS_INFO.phone.tel}`}>{BUSINESS_INFO.phone.display}</a>
              <a className="break-all text-base font-medium text-brand-blue hover:underline" href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email}</a>
            </div>
          </div>
        </section>

        {offerActive && (
          <section aria-labelledby="relocation-sale" className="mt-12 grid items-center gap-6 rounded-2xl bg-neutral-50 p-6 sm:mt-16 sm:grid-cols-[1fr_1.1fr] sm:gap-12 sm:p-10">
            <Link href={PRODUCT_PATH} className="relative block aspect-square max-h-80 overflow-hidden rounded-xl bg-white">
              <Image src={image} alt="Enviro Aqua stainless steel three-stage whole-house water filter" fill sizes="(min-width: 640px) 40vw, 90vw" className="object-contain p-4" />
            </Link>
            <div>
              <h2 id="relocation-sale" className="text-3xl font-semibold tracking-[-0.04em] text-neutral-900 sm:text-4xl">Warehouse Relocation Sale</h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">To help move stock before our relocation is complete, we're offering our stainless steel three-stage whole-house water filter at a special price.</p>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-5xl font-semibold tracking-[-0.05em] text-neutral-900">$999</span>
                <span className="text-base text-neutral-500">Normally <s>$1,299</s></span>
              </div>
              <p className="mt-2 text-sm font-semibold text-brand-blue">Save $300 until our move to the new warehouse is complete.</p>
              <Link href={PRODUCT_PATH} className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-blue px-6 py-3 font-semibold text-white hover:bg-brand-blue-hover">
                View the offer <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
