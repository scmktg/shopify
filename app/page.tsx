import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { CATEGORIES } from '@/content/categories';
import { ProductCard } from '@/components/product/ProductCard';
import { getProductByHandle } from '@/lib/shopify/queries/getProductByHandle';
import { getProductUrl } from '@/lib/utils/productUrl';
import { JsonLdScript } from '@/lib/seo/JsonLdScript';
import { faqPageSchema } from '@/lib/seo/jsonld';
import { HomeReviewsSection } from '@/components/reviews/HomeReviewsSection';
import { AnimatedThreeWayTapShowcase } from '@/components/home/AnimatedThreeWayTapShowcase';
import type { Product, ProductCardData } from '@/types/product';
import warehouseStyles from './warehouse-relocation/warehouse-hero.module.css';

const FEATURED = {
  wholeHouse: 'wm-3-stages-20-x-4-5-triple-big-blue-whole-house-water-filter-system',
  threeWayTap:
    '3-way-filtered-kitchen-tap-for-ro-water-filters-mixer-in-black-nickel-gold-and-c',
  underSink: 'under-sink-water-filter-2-stage-sediment-carbon',
  premiumPair:
    'twin-pair-of-water-filter-cartridges-premium-carbon-cto-plus-sediment-pp-10-x-2',
} as const;

export const metadata: Metadata = {
  title: 'Water Filters & Water Filtration Systems Australia | EnviroAqua',
  description:
    'Shop whole-house, under-sink and commercial water filtration, filtered-water taps and replacement cartridges from EnviroAqua Australia.',
  alternates: { canonical: '/' },
  verification: {
    google: 'Uu1dcLCaDuZb3l3dynm2aRNtOacQjYyX1bToX93xCH4',
  },
};

export const revalidate = 60;

const TAP_FINISH_HANDLES = [
  FEATURED.threeWayTap,
  '3-way-filtered-kitchen-mixer-tap-brushed-gold-watermark-wels',
  '3-way-filtered-kitchen-mixer-tap-stainless-steel-watermark-wels',
  '3-way-filtered-kitchen-mixer-tap-polished-chrome-watermark-wels',
] as const;

const CATEGORY_BLURBS: Record<string, string> = {
  'water-filters':
    'Under-sink, whole-house, reverse osmosis, UV, bench-top and commercial systems.',
  cartridges:
    'Sediment, carbon, RO membranes, alkaline and complete replacement sets.',
  'bubblers-and-coolers':
    'Commercial drinking bubblers, water coolers, chillers and replacement parts.',
  'pumps-and-tanks':
    '12V pumps, booster pumps, pressure tanks, dosing tanks and components.',
  plumbing: 'Filtered-water taps, kitchen taps, bathroom fittings and bundles.',
};

function toCardData(product: Product): ProductCardData {
  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    productType: product.productType,
    tags: product.tags,
    featuredImage: product.featuredImage,
    price: product.priceRange.minVariantPrice,
    housingSize: product.metafields.housing_size,
    variants: product.variants,
  };
}

async function loadFeaturedProduct(handle: string): Promise<ProductCardData | null> {
  const product = await getProductByHandle(handle);
  return product ? toCardData(product) : null;
}

export default async function HomePage() {
  const [wholeHouseProduct, tapFinishes, underSink, premiumPair] =
    await Promise.all([
      getProductByHandle(FEATURED.wholeHouse),
      Promise.all(TAP_FINISH_HANDLES.map(loadFeaturedProduct)),
      loadFeaturedProduct(FEATURED.underSink),
      loadFeaturedProduct(FEATURED.premiumPair),
    ]);
  const wholeHouse = wholeHouseProduct ? toCardData(wholeHouseProduct) : null;
  const saleVariant = wholeHouseProduct?.variants.find((variant) => variant.sku === 'EA-WF-WH-3S-03');
  const relocationOfferActive = !!saleVariant?.availableForSale &&
    saleVariant.price.currencyCode === 'AUD' &&
    Number(saleVariant.price.amount) === 999 &&
    saleVariant.compareAtPrice?.currencyCode === 'AUD' &&
    Number(saleVariant.compareAtPrice.amount) === 1299;

  return (
    <>
      <Hero />

      <WarehouseRelocationFeature offerActive={relocationOfferActive} />

      <WholeHouseShowcase product={wholeHouse} />

      <AnimatedThreeWayTapShowcase products={tapFinishes} />

      <ProductSpotlight
        product={underSink}
        eyebrow="Simple drinking-water filtration"
        title="2-stage under-sink water filter"
        body="For customers who want a straightforward drinking-water system without moving immediately to reverse osmosis, this 2-stage under-sink system is the clearest entry point. It keeps the decision simple while still giving buyers an easy route to compare more advanced under-sink systems."
        bullets={[
          'Compact point-of-use filtration under the kitchen sink',
          'A simple step up from unfiltered mains drinking water',
          'Easy comparison point before considering more advanced systems',
        ]}
        rangeHref="/water-filters/under-sink/"
        rangeLabel="Explore all under-sink water filters"
        tone="light"
      />

      <ProductSpotlight
        product={premiumPair}
        eyebrow="Replacement cartridges"
        title="Premium carbon + sediment cartridge pair"
        body="For repeat customers and anyone maintaining a standard two-stage system, the premium carbon and sediment pair is the replacement set to make easiest to find. It gives customers one obvious maintenance purchase while keeping the wider cartridge catalogue one click away for other sizes, stages and media types."
        bullets={[
          'Premium sediment + carbon replacement pair',
          'Ideal as a clear recurring-purchase pathway',
          'Wider cartridge range available for other housings and systems',
        ]}
        rangeHref="/cartridges/"
        rangeLabel="Explore all replacement cartridges"
        tone="white"
      />

      <CategoryGrid />
      <WhyEnviroAqua />
      <HomeReviewsSection />
      <Faq />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f5f8fa]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 h-[36rem] w-[36rem] rounded-full bg-sky-100/60 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-7 pb-12 pt-12 sm:gap-12 sm:px-6 sm:pb-14 sm:pt-16 lg:min-h-[620px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8 lg:py-16">
        <div className="relative z-10 mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <p className="text-[clamp(2.25rem,9.3vw,4.5rem)] font-bold leading-[1.08] sm:leading-[1.06] tracking-[-0.045em] text-slate-950">
            Healthier water
            <span className="block text-brand-blue">starts here.</span>
          </p>
          <h1 className="mt-5 text-sm font-semibold leading-relaxed tracking-tight text-slate-800 sm:mt-6 sm:text-lg">
            The Best Water Filters for Australian Homes &amp; Businesses
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Whether you&apos;re after a whole house water filter, a drinking
            fountain or a dosing tank, we&apos;ve got a comprehensive range of
            solutions. Australian stocked, at wholesale prices for everyone.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-3 lg:justify-start">
            <Link
              href="/water-filters/"
              className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-xl bg-brand-blue px-2 py-3 text-[12px] font-semibold min-[380px]:text-[13px] sm:min-h-12 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-base text-white shadow-sm transition-colors hover:bg-brand-blue-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Shop water filters
              <ChevronRight size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            </Link>
            <Link
              href="/cartridges/"
              className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-xl bg-slate-950 px-2 py-3 text-[12px] font-semibold min-[380px]:text-[13px] sm:min-h-12 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-base text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950"
            >
              Shop cartridges
              <ChevronRight size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 text-xs font-medium leading-relaxed text-slate-500 sm:mt-7 sm:text-sm">
            Quality filtration. Fair prices. Australia-wide delivery.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[580px] pb-3 pr-3 sm:pb-5 sm:pr-5 lg:max-w-none">
          <div aria-hidden="true" className="absolute bottom-0 right-0 top-3 left-3 rounded-[1.5rem] bg-[#DCEFEA] sm:top-5 sm:left-5 sm:rounded-[2rem]" />
          <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-white shadow-[0_24px_70px_-35px_rgba(15,23,42,0.35)] sm:rounded-[2rem]">
            <Image
              src="https://cdn.shopify.com/s/files/1/0984/4693/4337/files/Enviro_Aqua_Water_Filter_Showroom_Specialist.png?v=1793771538"
              alt="Enviro Aqua water filtration showroom showcasing water filter systems and specialist solutions"
              fill
              priority
              sizes="(max-width: 639px) calc(100vw - 68px), (max-width: 1023px) calc(100vw - 72px), (max-width: 1280px) 46vw, 580px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function WarehouseRelocationFeature({ offerActive }: { offerActive: boolean }) {
  return (
    <section aria-labelledby="homepage-relocation-title" className="overflow-hidden border-b border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-xl text-center lg:order-2 lg:mx-0 lg:text-left">
          <h2 id="homepage-relocation-title" className="text-[clamp(2.1rem,4.3vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-neutral-900">
            We're moving to Charmhaven.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            We're growing and moving to a larger warehouse on the Central Coast. Our new location is opening soon.
          </p>
          {offerActive && (
            <div className="mt-6 border-t border-neutral-200 pt-5">
              <p className="inline-flex items-center rounded-full bg-brand-blue-light px-3 py-1.5 text-xs font-semibold leading-5 text-brand-blue sm:text-sm">Warehouse Relocation Sale</p>
              <p className="mt-2 text-base font-medium text-neutral-800">Stainless steel 3-stage whole-house water filter</p>
              <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 lg:justify-start">
                <span className="text-4xl font-semibold leading-none tracking-[-0.05em] text-neutral-900 sm:text-5xl">$999</span>
                <span className="text-base text-neutral-500">Normally <s>$1,299</s></span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600"><strong className="font-semibold text-brand-blue">Save $300</strong>. Offer ends when our warehouse move is complete.</p>
            </div>
          )}
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
            {offerActive && (
              <Link href={getProductUrl(FEATURED.wholeHouse)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue">
                Shop the $999 offer <ChevronRight size={18} aria-hidden="true" />
              </Link>
            )}
            <Link href="/warehouse-relocation" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue">
              About our move <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure className={`${warehouseStyles.warehouseVisual} lg:order-1`}>
          <div className={warehouseStyles.atmosphere} aria-hidden="true" />
          <div className={warehouseStyles.contours} aria-hidden="true" />
          <div className={warehouseStyles.groundShadow} aria-hidden="true" />
          <Image
            src="/campaigns/charmhaven-warehouse.webp"
            alt="Architectural illustration of Enviro Aqua's new warehouse in Charmhaven NSW"
            width={1600}
            height={900}
            sizes="(min-width: 1280px) 610px, (min-width: 1024px) 50vw, 100vw"
            className={warehouseStyles.building}
          />
        </figure>
      </div>
    </section>
  );
}

interface WholeHouseShowcaseProps {
  product: ProductCardData | null;
}

function WholeHouseShowcase({ product }: WholeHouseShowcaseProps) {
  const price = product
    ? new Intl.NumberFormat('en-AU', {
        style: 'currency',
        currency: product.price.currencyCode,
      }).format(Number(product.price.amount))
    : null;

  return (
    <section
      aria-labelledby="whole-house-showcase-title"
      className="overflow-hidden border-b border-gray-200 bg-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2
            id="whole-house-showcase-title"
            className="flex flex-col items-center tracking-[-0.035em] text-black lg:items-start"
          >
            <span className="block text-[clamp(1.4rem,2.7vw,2.5rem)] font-light leading-[1.22] whitespace-nowrap">
              Every Tap. Every Shower.
            </span>
            <span className="mt-1 block text-[clamp(3rem,5.2vw,5rem)] font-semibold leading-[1.07] tracking-[-0.045em] water-flow-shine">
              Filtered Water.
            </span>
            <span className="mt-3 block whitespace-nowrap text-[clamp(0.98rem,2.45vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.05em]">
              Throughout Your Entire Home.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-black/65 lg:mx-0">
            Why filter just one tap when you can filter your entire home? Purchase the sleek stainless steel system to take care of all of your filtration needs.
          </p>
          {product && (
            <div className="mt-8 text-center lg:text-left">
              <p className="text-2xl font-semibold tracking-tight text-black">
                {price}
              </p>
              <p className="mt-1 text-sm font-semibold text-black/75">
                Free Australia-wide delivery
              </p>
              <Link
                href={getProductUrl(product.handle)}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-black px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:w-auto"
              >
                Shop now
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
            </div>
          )}
          {!product && <p className="mt-8 text-sm text-black/60">This system is temporarily unavailable.</p>}
        </div>

        <div className="relative mx-auto w-full max-w-[580px]">
          <div className="relative aspect-square overflow-hidden bg-transparent">
            {product?.featuredImage ? (
              <Image
                src={product.featuredImage.url}
                alt={product.featuredImage.altText || product.title}
                fill
                sizes="(max-width: 1023px) 92vw, 44vw"
                className="object-contain p-6 sm:p-10"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-8 text-center text-sm text-black/55">
                Whole-house filtration system
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

type SpotlightTone = 'light' | 'white' | 'dark';

interface ProductSpotlightProps {
  product: ProductCardData | null;
  eyebrow: string;
  title: string;
  body: string;
  bullets: ReadonlyArray<string>;
  rangeHref: string;
  rangeLabel: string;
  tone: SpotlightTone;
}

function ProductSpotlight({
  product,
  eyebrow,
  title,
  body,
  bullets,
  rangeHref,
  rangeLabel,
  tone,
}: ProductSpotlightProps) {
  const dark = tone === 'dark';
  const sectionClass = dark
    ? 'bg-gray-950 text-white border-b border-gray-800'
    : tone === 'light'
      ? 'bg-gray-50 border-b border-gray-200'
      : 'bg-white border-b border-gray-200';

  const bodyClass = dark ? 'text-white/70' : 'text-black/70';
  const headingClass = dark ? 'text-white' : 'text-black';

  return (
    <section className={sectionClass}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
          <div className={`text-center lg:text-left ${dark ? 'lg:order-2' : ''}`}>
            <p
              className={`text-sm font-semibold uppercase tracking-wider ${dark ? 'text-white/60' : 'text-brand-blue'}`}
            >
              {eyebrow}
            </p>
            <h2 className={`mt-2 text-3xl md:text-4xl font-semibold tracking-tight ${headingClass}`}>
              {title}
            </h2>
            <p className={`mt-4 text-base md:text-lg leading-relaxed ${bodyClass}`}>
              {body}
            </p>
            <ul className={`mx-auto mt-6 max-w-lg space-y-3 text-sm md:text-base lg:mx-0 ${bodyClass}`}>
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start justify-center gap-2 lg:justify-start lg:gap-3">
                  <span
                    aria-hidden="true"
                    className={`mt-2 hidden h-1.5 w-1.5 rounded-full flex-shrink-0 lg:block ${dark ? 'bg-white' : 'bg-brand-blue'}`}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              {product ? (
                <Link
                  href={getProductUrl(product.handle)}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center font-semibold transition-colors ${
                    dark
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'bg-brand-blue text-white hover:bg-brand-blue-hover'
                  }`}
                >
                  View this product
                </Link>
              ) : null}
              <Link
                href={rangeHref}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-center font-semibold transition-colors ${
                  dark
                    ? 'border-white/25 text-white hover:border-white/60'
                    : 'border-gray-300 text-black hover:border-brand-blue hover:text-brand-blue'
                }`}
              >
                {rangeLabel}
                <ChevronRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={dark ? 'lg:order-1' : ''}>
            {product ? (
              <div className={`mx-auto max-w-md rounded-lg p-5 sm:p-7 ${dark ? 'bg-white' : 'bg-white border border-gray-200'}`}>
                <ProductCard product={product} />
              </div>
            ) : (
              <div className="rounded border border-dashed border-gray-300 p-8 text-sm text-black/60">
                This featured product is temporarily unavailable.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10 lg:mx-0 lg:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold text-black tracking-tight">
            Explore the full range
          </h2>
          <p className="mt-2 text-base text-black/70">
            The spotlights above are our clearest starting points. Browse the
            full catalogue when you need a different configuration, application
            or replacement part.
          </p>
        </div>
        <ul
          role="list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-gray-200 border border-gray-200 rounded overflow-hidden"
        >
          {CATEGORIES.map((category) => (
            <li key={category.slug} className="bg-white">
              <Link
                href={`/${category.slug}/`}
                className="group flex h-full flex-col items-center p-6 text-center transition-colors hover:bg-gray-50 lg:items-start lg:text-left"
              >
                <h3 className="text-lg font-semibold text-black">
                  {category.label}
                </h3>
                <p className="mt-2 text-sm text-black/70 flex-1">
                  {CATEGORY_BLURBS[category.slug] ?? category.label}
                </p>
                <span className="mt-5 inline-flex items-center justify-center gap-1 text-sm font-semibold text-brand-blue lg:justify-start">
                  Shop {category.label.toLowerCase()}
                  <ChevronRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhyEnviroAqua() {
  return (
    <section className="border-b border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 text-center lg:grid-cols-[1fr_1.4fr] lg:gap-14 lg:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
              Why EnviroAqua
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-black tracking-tight">
              Water filtration without the guesswork
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-black/70">
            <div>
              <h3 className="font-semibold text-black">Clear product facts</h3>
              <p className="mt-2">
                Product pages separate filtration performance, compatibility,
                installation requirements and compliance information.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-black">Specialist range</h3>
              <p className="mt-2">
                From replacement cartridges to whole-house and commercial
                systems, the range is organised around the job being solved.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-black">Australia-wide supply</h3>
              <p className="mt-2">
                Most products ship Australia-wide, with freight or pickup
                requirements shown where special handling is needed.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-black">Local help when needed</h3>
              <p className="mt-2">
                Our Wyong NSW team can help identify the right system,
                replacement filter or installation pathway.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'Which type of water filter should I choose?',
    a: 'Choose based on where you want filtered water and what you want the system to do. An under-sink filter treats drinking and cooking water at one kitchen tap. A whole-house system treats water before it is distributed around the property. Reverse osmosis is a point-of-use option for customers who want a broader level of drinking-water filtration. Commercial systems are sized around application, flow and daily demand.',
  },
  {
    q: 'What is the difference between a whole-house water filter and an under-sink water filter?',
    a: 'A whole-house water filter is installed on the incoming water line so filtered water can reach multiple taps, showers and appliances. An under-sink filter treats only the water supplied to a specific drinking-water tap. Whole-house filtration is the better fit when you want property-wide treatment; under-sink filtration is simpler when drinking and cooking water are the main priority.',
  },
  {
    q: 'When should I choose reverse osmosis instead of a standard under-sink filter?',
    a: 'A standard under-sink system is usually the simpler choice when the goal is sediment, chlorine, taste and odour reduction. Reverse osmosis adds a membrane stage and is used when customers want more comprehensive point-of-use filtration. Because exact reduction performance varies by system and membrane, compare the documented specifications and performance claims on the relevant product page before choosing.',
  },
  {
    q: 'What is a 3-way filtered kitchen tap?',
    a: 'A 3-way filtered kitchen tap combines normal hot water, normal cold water and a separate filtered-water pathway in one mixer. The filtered line remains separate from the unfiltered hot and cold supply inside the tap, which removes the need for a second small drinking-water faucet on the benchtop.',
  },
  {
    q: 'Can a 3-way kitchen tap work with my existing water filter?',
    a: 'Often, yes, provided the filter uses compatible plumbing connections and is designed to supply a separate filtered-water line. Three-way taps can be paired with many under-sink and reverse-osmosis systems, but connection sizes, pressure requirements and fittings vary. Check the compatibility information on both the tap and filter product pages before ordering.',
  },
  {
    q: 'What is the difference between a commercial water bubbler and a water cooler?',
    a: 'A commercial water bubbler is typically a plumbed-in drinking fixture designed for frequent direct drinking, while a water cooler is generally designed to dispense drinking water into a cup or bottle. Some commercial units combine bubbler, bottle-fill and chilled-water functions. The right format depends on the site, expected traffic and how users will drink from it.',
  },
  {
    q: 'What type of water bubbler is suitable for schools, factories, offices and gyms?',
    a: 'Start with the environment, expected number of users, required chilled-water output and whether bottle filling is needed. Stainless-steel commercial bubblers are commonly chosen for high-use settings because they are durable and easy to clean. Schools, factories, offices and gyms can have very different peak demand, so use the relevant application guide or compare the commercial bubbler range before selecting a model.',
  },
  {
    q: 'How often should water-filter cartridges be replaced?',
    a: 'Replacement timing depends on cartridge type, water quality, system size and water usage. Many household sediment and carbon cartridges are replaced on a regular maintenance cycle, but the correct interval is the one specified for the particular cartridge or system. Replace earlier if flow drops or if taste, odour or sediment performance noticeably changes.',
  },
  {
    q: 'How do I know which replacement cartridge fits my water filter?',
    a: 'Match the cartridge dimensions, media type and filtration stage to the existing housing or system. Common cartridge formats include 10-inch and 20-inch lengths in standard or larger-diameter housings, but the same physical size can be available in different media. Check the existing cartridge label, system specifications or product compatibility information before ordering a replacement set.',
  },
  {
    q: 'Do water filters and filtered-water taps need WaterMark certification in Australia?',
    a: 'WaterMark requirements apply to plumbing products and materials that fall within the Australian WaterMark Certification Scheme and are installed in regulated plumbing work. Whether certification is required depends on the product and installation. EnviroAqua identifies WaterMark-certified products where applicable and shows compliance information on individual product pages; regulated plumbing work should be confirmed with the installer and relevant Australian requirements.',
  },
  {
    q: 'Do you ship water filters and replacement cartridges Australia-wide?',
    a: 'Yes. Most EnviroAqua products ship Australia-wide. Parcel delivery is calculated from the packed weight and destination, while selected bulky or fragile products use different freight or Click & Collect arrangements. Stocked parcel orders placed before 12pm AEST normally dispatch the same business day from Wyong on the Central Coast NSW.',
  },
];

function Faq() {
  return (
    <section className="bg-white">
      <JsonLdScript data={faqPageSchema(FAQ_ITEMS)} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
            Water filter FAQ
          </p>
        <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-black tracking-tight">
          Water filtration buying questions
        </h2>
        <p className="mt-3 text-base text-black/70">
          Start here for the broad buying decisions. Our application and help
          guides go deeper into system sizing, contaminants, installation and
          product-specific requirements.
        </p>
        </div>
        <div className="mt-6 border-t border-gray-200">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group border-b border-gray-200">
              <summary className="flex items-start justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold text-black">{item.q}</h3>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="flex-shrink-0 mt-0.5 text-black/60 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 text-base text-black/80">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
