import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, ChevronDown, Droplets, GlassWater, CookingPot, ShowerHead, ShieldCheck, Truck, MapPin, Wrench, Phone } from 'lucide-react';
import { getProductByHandle } from '@/lib/shopify/queries/getProductByHandle';
import { WatermarkBadge } from '@/components/product/WatermarkBadge';

const HANDLE = 'wm-3-stages-20-x-4-5-triple-big-blue-whole-house-water-filter-system';
const PRODUCT_PATH = '/water-filters/whole-house/' + HANDLE;
const IMAGE_FALLBACK = 'https://cdn.shopify.com/s/files/1/0984/4693/4337/files/stainless-steel-whole-house-water-filter-front-view.png?v=1794258886';
const OFFER_PRICE = 999;
const PREVIEW_PREVIOUS_PRICE = 1299;
const CTA_CLASS = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-brand-blue px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-blue-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue';
const TEXT_LINK = 'inline-flex items-center gap-2 font-semibold text-brand-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue';

export const metadata: Metadata = {
  title: 'Better Water for 2027 — Warehouse Relocation Offer',
  description: 'A fresh start begins at home. Discover Enviro Aqua’s WaterMark-certified stainless steel three-stage whole-house water filtration system.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'A fresh start begins at home | Enviro Aqua',
    description: 'Better water throughout your home in 2027.',
    images: ['/campaigns/better-water-2027.webp'],
  },
};
export const dynamic = 'force-dynamic';

function money(amount: number) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 }).format(amount);
}

const benefits = [
  { icon: GlassWater, title: 'Drinking water', text: 'Reduce chlorine taste and odour in your everyday tap water.' },
  { icon: CookingPot, title: 'Cooking & preparing meals', text: 'Use filtered water when washing produce and preparing food.' },
  { icon: ShowerHead, title: 'Showers & daily routines', text: 'Reduce suspended sediment in water supplied to the rest of your home.' },
];

const FAQS = [
  { q: 'Does this filter water throughout my home?', a: 'The system is designed to be installed on the incoming cold-water main, before water is distributed through the home. Speak to your plumber about the best location and whether any outlets should be bypassed.' },
  { q: 'Is installation included in the $999 price?', a: 'No. The offer is for the filtration equipment only. Arrange installation with a licensed plumber. Supply-and-install packages are available separately for eligible Sydney and Central Coast properties.' },
  { q: 'What kind of water supply is it designed for?', a: 'This system is intended for suitable treated mains or town water. If you use tank, bore or untreated water, contact our team so we can help identify an appropriate treatment system.' },
  { q: 'When should I replace the cartridges?', a: 'The recommended service interval is 6–12 months, depending on your incoming water quality, consumption and cartridge condition. The system accepts standard 20-inch by 4.5-inch Big Blue replacement cartridges.' },
  { q: 'How much is shipping?', a: 'Your delivery cost is calculated at checkout based on your postcode. Free click and collect is available from our Wyong showroom for eligible orders. See our shipping information for details.' },
  { q: 'What does WaterMark certification mean?', a: 'The system is listed as WaterMark certified. Certification relates to the applicable product requirements; it does not by itself establish removal of every contaminant. Have your licensed plumber confirm suitability for your property.' },
];

export default async function BetterWater2027Page() {
  const preview = process.env.VERCEL_ENV !== 'production';
  const product = await getProductByHandle(HANDLE).catch(() => null);
  const variant = product?.variants.find((item) => item.sku === 'EA-WF-WH-3S-03') ?? null;
  const currentPrice = variant?.price.currencyCode === 'AUD' ? Number(variant.price.amount) : null;
  const shopPrice = variant?.compareAtPrice?.currencyCode === 'AUD' ? Number(variant.compareAtPrice.amount) : null;
  const offerActive = !!variant?.availableForSale && currentPrice === OFFER_PRICE && shopPrice === PREVIEW_PREVIOUS_PRICE;
  // Never advertise the proposed offer on production while the Shopify price or availability disagrees.
  if (!preview && !offerActive) notFound();
  const previousPrice = offerActive && shopPrice && shopPrice > OFFER_PRICE ? shopPrice : preview && !offerActive ? PREVIEW_PREVIOUS_PRICE : null;
  const productImage = product?.featuredImage?.url || IMAGE_FALLBACK;
  const productImageAlt = 'Enviro Aqua stainless steel three-stage whole-house water filter with three pressure gauges';
  const purchaseLabel = offerActive ? 'Shop the $999 offer' : 'View product details';
  return (
    <div className="overflow-x-clip bg-white text-black">
      {preview && (
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-center text-xs font-medium text-gray-600 sm:text-sm">
          Campaign preview · Proposed offer for review only{!offerActive && (currentPrice !== null ? ' · Current Shopify price ' + money(currentPrice) : ' · Shopify price or availability not confirmed')}
        </div>
      )}

      <section aria-labelledby="campaign-title" className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center py-2 lg:py-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-gray-600">
              <span>Warehouse relocation sale</span><span className="hidden text-gray-300 sm:inline" aria-hidden="true">/</span><span>New Year 2027</span>
            </div>
            <h1 id="campaign-title" className="mt-5 max-w-xl text-[clamp(2.8rem,5.4vw,5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
              A fresh start<br className="hidden sm:block" /> begins at home.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-600 sm:text-xl">
              Start 2027 with better water throughout your home. Our premium three-stage, WaterMark-certified whole-house system is now available at exceptional value.
            </p>
            <div className="mt-7 flex items-center gap-4 border-y border-gray-200 py-4 sm:gap-6">
              <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
                <Image src={productImage} alt={productImageAlt} fill sizes="112px" className="object-contain" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-600">Stainless steel whole-house system</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.055em] sm:text-5xl">{money(OFFER_PRICE)}</span>
                  {previousPrice !== null && <s className="text-lg text-gray-500">{money(previousPrice)}</s>}
                </div>
                {previousPrice !== null && <p className="mt-2 text-sm font-semibold">Save {money(previousPrice - OFFER_PRICE)}</p>}
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 min-[440px]:flex-row min-[440px]:items-center">
              <a href="#offer" className={CTA_CLASS}>Explore the offer <ArrowRight size={19} aria-hidden="true" /></a>
              <a href="#how-it-works" className={TEXT_LINK + ' justify-center py-2 text-sm'}>How it works <ChevronDown size={17} aria-hidden="true" /></a>
            </div>
            <p className="mt-3 text-xs text-gray-500">Equipment only. Installation and delivery are separate.</p>
          </div>
          <div className="relative min-h-[340px] overflow-hidden rounded-md bg-gray-100 sm:min-h-[420px] lg:min-h-[600px]">
            <Image src="/campaigns/better-water-2027.webp" alt="A father and daughter filling a glass of water in a bright Australian family kitchen" fill preload sizes="(max-width: 1023px) 100vw, 52vw" className="object-cover object-[56%_center]" />
            <div className="absolute bottom-4 left-4 right-4 max-w-sm border border-white/60 bg-white/95 p-4 sm:bottom-6 sm:left-6 sm:right-auto sm:p-5">
              <p className="text-sm font-semibold text-gray-900">A little everyday change.</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">Better-tasting water, from the kitchen to the rest of your home.</p>
            </div>
          </div>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 border-b border-gray-200 py-6 sm:grid-cols-4 sm:gap-6">
          {[
            { icon: ShieldCheck, title: 'WaterMark certified', detail: 'Certified equipment' },
            { icon: Truck, title: 'Australian stock', detail: 'Dispatch from Wyong, NSW' },
            { icon: MapPin, title: 'Local showroom', detail: 'Free click and collect' },
            { icon: Wrench, title: '12-month warranty', detail: 'Local product support' },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex min-w-0 items-start gap-3">
              <Icon size={23} strokeWidth={1.6} className="mt-1 shrink-0 text-black" aria-hidden="true" />
              <div><p className="text-sm font-semibold">{title}</p><p className="mt-1 text-xs leading-snug text-gray-600">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="how-title" className="mx-auto max-w-7xl scroll-mt-40 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <div className="max-w-lg">
            <h2 id="how-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]">One system.<br />Water for the whole home.</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">Installed where the water enters your property, the system treats your incoming water supply before it reaches your taps and household outlets.</p>
            <p className="mt-3 text-sm text-gray-500">Designed for suitable treated mains water. Installation by a licensed plumber.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article key={title} className="border border-gray-200 p-5">
                <Icon size={28} strokeWidth={1.5} className="mb-5" aria-hidden="true" />
                <h3 className="text-base font-semibold leading-snug">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="offer" aria-labelledby="offer-title" className="scroll-mt-40 border-y border-gray-200 bg-gray-50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative aspect-square overflow-hidden border border-gray-200 bg-white sm:aspect-[1.15] lg:aspect-square">
            <Image src={productImage} alt={productImageAlt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-contain p-8 sm:p-12" />
          </div>
          <div className="max-w-xl">
            <WatermarkBadge />
            <h2 id="offer-title" className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Premium filtration.<br />A remarkable price.</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">A wall-mounted, stainless steel filtration system built around three full-size Big Blue housings and readily available replacement cartridges.</p>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {['Three-stage filtration', '20″ × 4.5″ cartridges', 'Stainless steel cover', '1-inch inlet and outlet', 'Three pressure gauges', 'Standard cartridge format'].map((feature) => <li key={feature} className="flex items-center gap-2"><Check size={17} strokeWidth={2} aria-hidden="true" className="shrink-0" />{feature}</li>)}
            </ul>
            <div className="mt-7 border-t border-gray-200 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-600">Warehouse relocation offer</p>
              <div className="mt-2 flex flex-wrap items-baseline gap-3">
                <span className="text-5xl font-semibold leading-none tracking-[-0.055em]">{money(OFFER_PRICE)}</span>
                {previousPrice !== null && <s className="text-xl text-gray-500">{money(previousPrice)}</s>}
                {previousPrice !== null && <span className="text-sm font-semibold">Save {money(previousPrice - OFFER_PRICE)}</span>}
              </div>
              <p className="mt-3 text-sm text-gray-600">Equipment only, including GST. Delivery calculated at checkout.</p>
              <Link href={PRODUCT_PATH} className={CTA_CLASS + ' mt-5 w-full sm:w-auto'}>{purchaseLabel}<ArrowRight size={19} aria-hidden="true" /></Link>
              {preview && !offerActive && <p className="mt-3 text-sm text-gray-600">Preview only: the proposed sale price is not yet confirmed in Shopify. The product page shows its actual current price and availability.</p>}
              <p className="mt-4 text-xs text-gray-500">Eligible in-stock orders before midday on a business day normally dispatch the same day. <Link href="/shipping" className="underline">Shipping details</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="filtration-title" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="filtration-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Three stages, working together.</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">Sediment filtration and activated carbon help address common water-quality concerns associated with treated mains water.</p>
        </div>
        <div className="mt-8 grid border border-gray-200 md:grid-cols-3">
          {[
            ['Stage 1', 'Sediment filtration', 'Helps capture suspended particles such as dirt, sand, silt and rust.'],
            ['Stage 2', 'Activated carbon', 'Helps reduce chlorine taste and odour.'],
            ['Stage 3', 'Final polishing', 'An additional treatment stage; performance depends on the cartridges installed.'],
          ].map(([stage, title, text], index) => (
            <article key={stage} className={'p-6 sm:p-8 ' + (index > 0 ? 'border-t border-gray-200 md:border-t-0 md:border-l' : '')}>
              <Droplets size={28} strokeWidth={1.4} aria-hidden="true" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{stage}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-gray-500">Cartridges typically need replacement every 6–12 months, depending on water quality and usage. <Link href="/cartridges" className={TEXT_LINK}>Browse replacement cartridges <ArrowRight size={15} aria-hidden="true" /></Link></p>
      </section>

      <section aria-labelledby="relocation-title" className="border-y border-gray-200">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:px-8">
          <div>
            <h2 id="relocation-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">We're making room.<br />You're getting more value.</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">As Enviro Aqua relocates to a larger warehouse, we're offering our stainless steel whole-house filtration system at a special price until the move is complete.</p>
            <Link href="/warehouse-relocation" className={TEXT_LINK + ' mt-4 text-sm'}>About our warehouse move <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="border border-gray-200 p-6 sm:p-8">
            <h3 className="text-xl font-semibold">Need help with installation?</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">Arrange a licensed plumber or explore our separate supply-and-install options for eligible properties on the Central Coast and in Sydney.</p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <Link href="/locations/central-coast-nsw/whole-house-water-filter-installation" className={TEXT_LINK}>Central Coast installation <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/locations/sydney-nsw/whole-house-water-filter-installation" className={TEXT_LINK}>Sydney installation <ArrowRight size={16} aria-hidden="true" /></Link>
              <a href="tel:0287728162" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"><Phone size={17} aria-hidden="true" />(02) 8772 8162</a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <h2 id="faq-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Before you buy.</h2>
            <p className="mt-3 text-base text-gray-600">Everything you need to know before making the switch.</p>
          </div>
          <div className="border-t border-gray-200">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group border-b border-gray-200">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue [&::-webkit-details-marker]:hidden">
                  <span>{q}</span><ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-6 text-sm leading-relaxed text-gray-600 sm:text-base">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="final-title" className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div><h2 id="final-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Better water for 2027.</h2><p className="mt-2 text-base text-gray-600">Make a fresh start with Enviro Aqua's warehouse relocation offer.</p></div>
          <Link href={PRODUCT_PATH} className={CTA_CLASS}>{purchaseLabel}<ArrowRight size={19} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
