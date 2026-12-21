import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, GlassWater, CookingPot, ShowerHead, Wrench, Gauge, ShieldCheck } from 'lucide-react';
import type { ProductContent } from '@/lib/products/schema';
import type { ProductImage } from '@/types/product';
import { FountainDetailSection } from './RoundBubblerTabs';
import { VariantSkuSpec } from './VariantSkuSpec';
import { FaqAccordion } from '@/components/editorial/FaqAccordion';

const REPLACEMENT_PATH = '/cartridges/cartridge-sets/whole-house-water-filter-replacement-set-3-stage-5-micron-20-x-4-5';
const REPLACEMENT_IMAGE = 'https://cdn.shopify.com/s/files/1/0984/4693/4337/files/3-stage-whole-house-water-filter-replacement-cartridge-set-20x4-5.png?v=1794351584';

const USES = [
  { icon: GlassWater, title: 'Drinking', detail: 'Helps reduce chlorine taste and odour in everyday tap water.' },
  { icon: CookingPot, title: 'Cooking', detail: 'Filtered mains water for meal preparation and washing produce.' },
  { icon: ShowerHead, title: 'Bathing', detail: 'Sediment filtration for the water supplied to showers and other household outlets.' },
];

const STAGES = [
  { name: 'Sediment filtration', detail: 'Helps capture suspended particles such as sand, dirt, silt and rust.' },
  { name: 'Activated carbon', detail: 'Helps reduce chlorine, unwanted tastes and odours.' },
  { name: 'Final polishing', detail: 'The third stage completes the treatment; performance depends on your cartridge configuration.' },
];

const SPEC_GROUPS = [
  { heading: 'Filtration & performance', labels: ['Stages', 'Cartridge format', 'Cartridge replacement interval', 'Cartridge compatibility'] },
  { heading: 'Construction & installation', labels: ['Cover / enclosure', 'Pressure gauges', 'Inlet/outlet', 'Installation', 'Service access'] },
  { heading: 'Product details & compliance', labels: ['System type', 'WaterMark certification'] },
];

export function WholeHouseFilterDetails({ content, images }: { content: ProductContent; images: ReadonlyArray<ProductImage> }) {
  const front = images.find((image) => image.url.includes('stainless-steel-whole-house-water-filter-front-view')) ?? images[0];
  const side = images.find((image) => image.url.includes('stainless-steel-whole-house-water-filter-side-view'));
  const specs = (content.fullSpecs ?? []).filter((item) => item.label.trim().toLowerCase() !== 'sku');
  const grouped = new Set(SPEC_GROUPS.flatMap((group) => group.labels));
  const remaining = specs.filter((item) => !grouped.has(item.label));

  return (
    <div className="mt-8 space-y-4 md:mt-0 md:space-y-16">
      <FountainDetailSection id="whole-house-description" title="Description" desktopClassName="md:pt-8">
        <section className="mx-auto max-w-4xl text-center" aria-labelledby="whole-house-story">
          <h2 id="whole-house-story" className="text-[clamp(2rem,4vw,3.8rem)] font-light leading-[1.13] tracking-tight text-black">
            Better water, from the moment<br className="hidden md:block" /> <strong className="font-semibold"> it enters your home.</strong>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-black/65">
            One permanent filtration system for your home. Installed at the point where your mains water enters the property, it helps treat water before it reaches your taps and household outlets.
          </p>
        </section>

        <section className="mx-auto mt-10 grid max-w-6xl items-center gap-7 md:grid-cols-[1.15fr_0.85fr] md:gap-12" aria-label="Whole-home filtration">
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-neutral-100 sm:aspect-[4/3]">
            <Image src="/campaigns/better-water-2027.webp" alt="A father and daughter filling a glass of water at their kitchen tap" fill sizes="(max-width: 767px) 100vw, 55vw" className="object-cover object-[56%_center]" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-black sm:text-3xl">Make every day a little better.</h3>
            <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
              {USES.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex gap-4 py-4">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-black/75" strokeWidth={1.6} aria-hidden="true" />
                  <div><h4 className="font-semibold text-black">{title}</h4><p className="mt-1 text-sm leading-6 text-black/65">{detail}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-black/55">Designed for suitable treated mains water. Individual installation arrangements may vary.</p>
          </div>
        </section>

        <section className="mt-16 border-t border-black/10 pt-12 sm:mt-20 sm:pt-16" aria-labelledby="whole-house-construction">
          <div className="mx-auto max-w-4xl text-center">
            <h3 id="whole-house-construction" className="text-[clamp(1.8rem,3.4vw,3.2rem)] font-light leading-tight tracking-tight text-black">
              Designed to last.<br className="hidden sm:block" /> <strong className="font-semibold"> Stainless steel construction.</strong>
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/65">A removable stainless steel cover and frame house the three full-size Big Blue filter housings, keeping the system tidy and accessible for routine servicing.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-2">
            {front && (
              <figure>
                <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-black/10 bg-white">
                  <Image src={front.url} alt={front.altText ?? 'Front view of the stainless steel whole-house filter'} fill sizes="(max-width: 767px) 100vw, 44vw" className="object-contain p-4" />
                </div>
                <figcaption className="mt-4">
                  <div className="flex items-center gap-2 text-base font-semibold text-black"><Gauge size={19} strokeWidth={1.7} aria-hidden="true" /> Three pressure gauges</div>
                  <p className="mt-1 text-sm leading-6 text-black/65">Monitor system pressure and use changes in pressure to help identify when servicing may be needed.</p>
                </figcaption>
              </figure>
            )}
            {side && (
              <figure>
                <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-black/10 bg-white">
                  <Image src={side.url} alt={side.altText ?? 'Side view of the stainless steel filtration system'} fill sizes="(max-width: 767px) 100vw, 44vw" className="object-contain p-4" />
                </div>
                <figcaption className="mt-4">
                  <div className="flex items-center gap-2 text-base font-semibold text-black"><Wrench size={19} strokeWidth={1.7} aria-hidden="true" /> Accessible service design</div>
                  <p className="mt-1 text-sm leading-6 text-black/65">Removable stainless steel cover, standard 1-inch connections and full-size cartridge housings.</p>
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        <section className="mt-16 border-t border-black/10 pt-12 sm:mt-20 sm:pt-16" aria-labelledby="whole-house-filtration">
          <div className="mx-auto max-w-4xl text-center">
            <h3 id="whole-house-filtration" className="text-[clamp(1.8rem,3.4vw,3.2rem)] font-light leading-tight tracking-tight text-black">
              Three stages. <strong className="font-semibold">One whole-house system.</strong>
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/65">Standard 20″ × 4.5″ Big Blue cartridges combine sediment and carbon filtration to address common concerns associated with treated mains water.</p>
          </div>
          <div className="mx-auto mt-8 grid max-w-6xl items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <figure>
              <div className="relative aspect-square overflow-hidden rounded-lg border border-black/10 bg-white">
                <Image src={REPLACEMENT_IMAGE} alt="Three replacement cartridges for the compatible Big Blue whole-house filter system" fill sizes="(max-width: 767px) 100vw, 44vw" className="object-contain p-6" />
              </div>
              <figcaption className="mt-3 text-center text-xs leading-5 text-black/55">Compatible replacement cartridge set, available separately.</figcaption>
            </figure>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {STAGES.map((stage, index) => (
                <div key={stage.name} className="flex items-start gap-4 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-sm font-semibold tabular-nums" aria-hidden="true">{index + 1}</span>
                  <div><h4 className="text-lg font-semibold text-black">{stage.name}</h4><p className="mt-1 text-sm leading-6 text-black/65">{stage.detail}</p></div>
                </div>
              ))}
              <div className="py-5">
                <p className="text-sm leading-6 text-black/65">Replace cartridges typically every 6–12 months, depending on water quality and usage.</p>
                <Link href={REPLACEMENT_PATH} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline underline-offset-4">View compatible replacement set <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-center text-sm leading-6 text-black/55">This is not a water softener or microbiological disinfection system. For untreated rainwater, bore water or additional contaminant concerns, speak to our team about suitable treatment.</p>
        </section>

        <section className="mx-auto mt-16 grid max-w-6xl gap-6 border-t border-black/10 pt-10 md:grid-cols-2 md:gap-10" aria-label="Installation and product information">
          {content.compliance?.watermark?.status === 'certified' && <div className="border border-black/10 p-5 sm:p-7">
            <ShieldCheck size={26} strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold tracking-tight">WaterMark certification</h3>
            <p className="mt-3 text-sm leading-6 text-black/65">{content.compliance?.note ?? 'Arrange installation with a licensed plumber.'}</p>
            <Link href="/help/watermark-certification-explained/" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline underline-offset-4">About WaterMark <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>}
          <div className="border border-black/10 p-5 sm:p-7">
            <Wrench size={26} strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold tracking-tight">Professional installation</h3>
            <p className="mt-3 text-sm leading-6 text-black/65">The product price is for the system only. Arrange a licensed plumber, or explore our separate supply-and-install options for eligible properties.</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              <Link href="/locations/central-coast-nsw/whole-house-water-filter-installation" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline underline-offset-4">Central Coast <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link href="/locations/sydney-nsw/whole-house-water-filter-installation" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline underline-offset-4">Sydney <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
        <div className="mt-10 hidden justify-center md:flex">
          <a href="#whole-house-specifications" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-black py-2 pl-7 pr-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">View specifications <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black"><ArrowUpRight size={18} aria-hidden="true" /></span></a>
        </div>
      </FountainDetailSection>

      <FountainDetailSection id="whole-house-specifications" title="Specifications" desktopClassName="md:border-t md:border-black/10 md:pt-14">
        <section aria-labelledby="whole-house-tech">
          <h2 id="whole-house-tech" className="text-xl font-semibold tracking-tight text-black sm:text-2xl">Technical specifications</h2>
          <p className="mt-2 text-sm text-black/60">Key filtration, connection and installation information.</p>
          <div className="mt-8 grid gap-x-14 gap-y-8 lg:grid-cols-2">
            {SPEC_GROUPS.map((group) => {
              const rows = specs.filter((item) => group.labels.includes(item.label));
              if (!rows.length) return null;
              return (
                <div key={group.heading} className="border-t border-black/10">
                  <h3 className="border-b border-black/10 py-4 text-sm font-semibold text-black">{group.heading}</h3>
                  <dl className="py-1">
                    {rows.map((row) => (
                      <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-4 border-b border-black/[0.07] py-3.5 text-sm last:border-0">
                        <dt className="text-black/60">{row.label}</dt><dd className="text-right font-medium text-black">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
            <div className="border-t border-black/10">
              <h3 className="border-b border-black/10 py-4 text-sm font-semibold text-black">Product identification</h3>
              <dl className="py-1 text-sm"><VariantSkuSpec />{remaining.map((row) => <div key={row.label} className="grid grid-cols-2 gap-4 border-b border-black/[0.07] py-3.5"><dt className="text-black/60">{row.label}</dt><dd className="text-right font-medium text-black">{row.value}</dd></div>)}</dl>
            </div>
          </div>
        </section>
      </FountainDetailSection>

      {content.faq?.length ? (
        <FountainDetailSection id="whole-house-faqs" title="FAQs" desktopClassName="md:border-t md:border-black/10 md:pt-14">
          <section className="mx-auto max-w-5xl" aria-labelledby="whole-house-faq-heading">
            <div className="mb-8 text-center md:mb-12">
              <h2 id="whole-house-faq-heading" className="text-2xl font-semibold tracking-tight text-black md:text-3xl">Frequently asked questions</h2>
              <p className="mt-3 text-sm leading-7 text-black/60">Everything you need to know before choosing your whole-house system.</p>
            </div>
            <FaqAccordion items={content.faq} variant="minimal" />
          </section>
        </FountainDetailSection>
      ) : null}
    </div>
  );
}
