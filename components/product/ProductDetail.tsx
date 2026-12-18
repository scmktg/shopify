import Link from 'next/link';
import type { Product, Money, ProductImage } from '@/types/product';
import { findSubcategory } from '@/content/categories';
import type { ProductContent } from '@/lib/products/schema';
import { CertificationSlot } from './CertificationSlot';
import { FamilySelector } from './FamilySelector';
import { ProductOverview } from './ProductOverview';
import { SquareBubblerDetails } from './SquareBubblerDetails';
import { HdpeBubblerDetails } from './HdpeBubblerDetails';
import { WholeHouseFilterDetails } from './WholeHouseFilterDetails';
import { RoundBubblerTabs, FountainDetailSection } from './RoundBubblerTabs';
import { ProductFeatures } from './ProductFeatures';
import { HeadlineSpecs } from './HeadlineSpecs';
import { RecommendedFor } from './RecommendedFor';
import { FullSpecs } from './FullSpecs';
import { ComplianceSection } from './ComplianceSection';
import { BoughtTogether } from './BoughtTogether';
import { MoreInCategory } from './MoreInCategory';
import { BrandTrustStrip } from './BrandTrustStrip';
import { PdpReviewsSlot } from '@/components/reviews/PdpReviewsSlot';
import { FaqAccordion } from '@/components/editorial/FaqAccordion';
import { ProductDeliveryInsights } from './ProductDeliveryInsights';
import { WaterMarkCertificationBanner } from './WaterMarkCertificationBanner';
import { isLeadFree } from './WatermarkBadge';
import { BubblerModelSelector } from './BubblerModelSelector';
import { VariantSelectionProvider } from './VariantSelectionProvider';
import { VariantProductGallery } from './VariantProductGallery';
import { VariantPurchaseControls } from './VariantPurchaseControls';
import { VariantProductTrustBlock } from './VariantProductTrustBlock';
import { VariantBuyBanner } from './VariantBuyBanner';
import { VariantMobileStickyBuyBar } from './VariantMobileStickyBuyBar';

import { ThreeWayTapSalesSections } from './ThreeWayTapSalesSections';
import { ThreeWayTapFinishEditorial } from './ThreeWayTapFinishEditorial';
import { ProductViewTracker } from '@/components/analytics/ProductViewTracker';
import { DosingTankComparison } from '@/components/category/DosingTankComparison';
import { shouldShowWaterMarkLeadFreeBadge, shouldShowWaterMarkTapBadge } from '@/lib/products/watermarkLeadFreeBadge';

const INSTALL_PACKAGE_TAG = 'offer:install-package';
const WHOLE_HOUSE_EDITORIAL_HANDLE = 'wm-3-stages-20-x-4-5-triple-big-blue-whole-house-water-filter-system';
const SHIPPING_QUOTE_ONLY_HANDLE = 'commercial-reverses-osmosis-ro-500lph-water-treatment-machinery-equipment';
const BRUSHED_GOLD_RO_TAP_HANDLE =
  'premium-ro-filter-tap-sus304-nsf-approved-in-black-nickel-and-gold';
const THREE_WAY_TAP_FINISHES: Record<string, 'Matte Black' | 'Brushed Gold' | 'Polished Chrome' | 'Brushed Nickel'> = {
  '3-way-filtered-kitchen-tap-for-ro-water-filters-mixer-in-black-nickel-gold-and-c': 'Matte Black',
  '3-way-filtered-kitchen-mixer-tap-brushed-gold-watermark-wels': 'Brushed Gold',
  '3-way-filtered-kitchen-mixer-tap-polished-chrome-watermark-wels': 'Polished Chrome',
  '3-way-filtered-kitchen-mixer-tap-stainless-steel-watermark-wels': 'Brushed Nickel',
};
const SOLD_OUT_THREE_STAGE_UV_HANDLE =
  '3-stages-whole-house-water-filter-and-uv-ultraviolet-sterilization-system';
const FOUR_STAGE_UV_PATH =
  '/water-filters/whole-house/4-stages-whole-house-water-filter-and-uv-ultraviolet-sterilization-system';

function offersInstallPackage(content: ProductContent): boolean {
  return (content.tags ?? []).includes(INSTALL_PACKAGE_TAG);
}

interface PackageComponentPreview {
  title: string;
  image: ProductImage | null;
}

interface PackageUpgrade {
  title: string;
  href: string;
  price: Money;
  savings: Money;
  available: boolean;
  tank: PackageComponentPreview | null;
  bund: PackageComponentPreview | null;
  componentLink: {
    title: string;
    href: string;
  } | null;
}

interface ProductDetailProps {
  product: Product;
  content: ProductContent;
  category: string;
  subcategory: string;
  familyPaths?: ReadonlyMap<string, string> | null;
  initialVariantId?: string | null;
  packageUpgrade?: PackageUpgrade | null;
}

export function ProductDetail({
  product,
  content,
  category,
  subcategory,
  familyPaths,
  initialVariantId = null,
  packageUpgrade = null,
}: ProductDetailProps) {
  const breadcrumbCategory = category;
  const breadcrumbSubcategory = subcategory;
  const subcategoryNode = findSubcategory(category, subcategory);
  const subcategoryLabel =
    subcategoryNode?.subcategory.label ?? humaniseSlug(subcategory);
  const boughtTogether = content.upsells?.boughtTogether ?? [];
  const moreSource = content.upsells?.moreInCategory ?? 'auto';
  const showFourStageAlternative =
    product.handle === SOLD_OUT_THREE_STAGE_UV_HANDLE &&
    !product.variants.some((variant) => variant.availableForSale);
  const requiresShippingQuote = product.handle === SHIPPING_QUOTE_ONLY_HANDLE;
  const isSquareBubbler = product.handle === 'commercial-water-bubbler-filtered-stainless-steel-watermark-certified-square-des';
  const isHdpeBubbler = product.handle === 'commercial-rust-free-filtered-cold-water-bubbler-wm';
  const isRoundBubbler = product.handle === 'commercial-stainless-steel-filtered-cold-water-bubbler-round-wm';
  // The round fountain is discontinued; retain its product page and model selector.
  const isDiscontinuedRoundBubbler = isRoundBubbler;
  const isEditorialBubbler = isSquareBubbler || isHdpeBubbler;
  const isKitchenTap = shouldShowWaterMarkTapBadge(product.handle);
  const editorialTapFinish = THREE_WAY_TAP_FINISHES[product.handle];
  const isBubbler = subcategory === 'bubblers';
  const isWholeHouseEditorial = product.handle === WHOLE_HOUSE_EDITORIAL_HANDLE;
  const useCompactPurchaseLayout = isBubbler || isWholeHouseEditorial;
  const useRefinedPurchaseLayout = isKitchenTap || useCompactPurchaseLayout;
  const isWarehouseRelocationOffer = isWholeHouseEditorial && product.variants.some((variant) =>
    variant.sku === 'EA-WF-WH-3S-03' && variant.availableForSale &&
    variant.price.currencyCode === 'AUD' && Number(variant.price.amount) === 999 &&
    variant.compareAtPrice?.currencyCode === 'AUD' && Number(variant.compareAtPrice.amount) === 1299
  );
  // Retain legacy supplier graphics in Shopify, but prefer the current clean
  // product photographs on this editorial product page.
  const cleanWholeHouseImages = isWholeHouseEditorial
    ? product.images.filter((image) => /stainless-steel-whole-house-water-filter-(front|side)-view/.test(image.url))
    : [];
  const galleryImages = cleanWholeHouseImages.length >= 2 ? cleanWholeHouseImages : product.images;
  // Use natural wrapping for a single customer-facing bubbler heading.
  const bubblerDisplayTitle = ({
    'commercial-stainless-steel-filtered-cold-water-bubbler-round-wm': 'Stainless Steel Water Fountain with Bubbler | 20 L/hr',
    'commercial-water-bubbler-filtered-stainless-steel-watermark-certified-square-des': 'Stainless Steel Water Fountain with Bubbler & Tap | 20 L/hr',
    'commercial-rust-free-filtered-cold-water-bubbler-wm': 'Granite Inspired Water Fountain with Bubbler & Tap | 20 L/hr',
  } as Record<string, string>)[product.handle] ?? product.title;

  return (
    <VariantSelectionProvider
      variants={product.variants}
      initialVariantId={initialVariantId}
    >
      <ProductViewTracker
        productId={product.id}
        productHandle={product.handle}
        itemName={product.title}
        category={subcategoryLabel}
        brand={product.vendor || 'Enviro Aqua'}
      />
      <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 pb-28 md:pb-12">
      <div className="mb-7 md:w-[calc((100%-3rem)/2)]"><nav aria-label="Breadcrumb" className="mx-auto flex w-full max-w-[70vh] flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium sm:text-sm">
        <Link href={`/${breadcrumbCategory}`} className="rounded-md text-black/55 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue">
          {subcategoryNode?.category.label ?? humaniseSlug(breadcrumbCategory)}
        </Link>
        <span aria-hidden="true" className="text-black/25">/</span>
        <Link href={`/${breadcrumbCategory}/${breadcrumbSubcategory}`} className="rounded-md font-semibold text-black/80 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue">
          {subcategoryLabel}
        </Link>
      </nav></div>

      <div className={useCompactPurchaseLayout ? 'grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8 lg:gap-10' : useRefinedPurchaseLayout ? 'grid grid-cols-1 items-start gap-7 md:grid-cols-2 md:gap-12 lg:gap-16' : 'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start'}>
        <div>
          <VariantProductGallery
            images={galleryImages}
            videos={subcategory === 'bubblers' ? product.videos : []}
            cinematicVideoOverlay={subcategory === 'bubblers'}
            showChilledFilteredBadges={isBubbler}
            showFilteredBadge={!product.handle.includes('non-filtered')}
            title={product.title}
            showLeadFreeBadge={isKitchenTap || (isBubbler && content.compliance?.watermark?.status === 'certified') || shouldShowWaterMarkLeadFreeBadge(product.handle, content)}
            watermarkLicence={content.compliance?.watermark?.licenceNumber}
            watermarkLeadFree
            watermarkPosition={isKitchenTap || isBubbler ? 'right' : 'left'}
          />
          {useCompactPurchaseLayout && content.compliance?.watermark?.status === 'certified' && (
            <WaterMarkCertificationBanner
              licenceNumber={content.compliance.watermark.licenceNumber}
              leadFree={!isWholeHouseEditorial && (isLeadFree(content) || shouldShowWaterMarkLeadFreeBadge(product.handle, content))}
            />
          )}
        </div>

        <div className={useCompactPurchaseLayout ? "min-w-0 md:pt-0" : useRefinedPurchaseLayout ? "md:sticky md:top-24 md:pt-1" : "md:sticky md:top-24"}>
          {isKitchenTap && (
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
              HOT, COLD &amp; FILTERED <span aria-hidden="true" className="mx-1 text-neutral-300">·</span> ALL IN ONE TAP
            </p>
          )}
          {isBubbler && (
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-neutral-500 sm:text-[11px]">
              DRINKING WATER FOUNTAINS
            </p>
          )}
          {isWholeHouseEditorial && (
            isWarehouseRelocationOffer ? (
              <div className="mb-5 flex min-h-14 items-center justify-center rounded-md bg-neutral-900 px-4 py-3.5 text-center text-white">
                <p className="text-base font-semibold tracking-[0.025em] sm:text-lg">Warehouse Relocation Sale</p>
              </div>
            ) : (
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-neutral-500 sm:text-[11px]">
                Whole house water filtration
              </p>
            )
          )}
          <h1 className={useCompactPurchaseLayout
            ? "text-[1.65rem] font-semibold leading-[1.18] tracking-[-0.03em] text-neutral-900 sm:text-[1.9rem] lg:text-[2.05rem]"
            : useRefinedPurchaseLayout
              ? "max-w-[24ch] text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.035em] text-neutral-900 sm:text-[2.25rem] lg:text-[2.55rem]"
              : "text-[1.65rem] md:text-[2.1rem] leading-tight font-semibold text-black tracking-tight"}>
            {isKitchenTap
              ? product.title.replace(/\s*\|\s*WaterMark\s*\+\s*WELS\s*$/i, '')
              : isBubbler
                ? bubblerDisplayTitle
                : isWholeHouseEditorial
                  ? 'Stainless Steel 3-Stage Whole House Water Filter'
                  : product.title}
          </h1>

          {isWholeHouseEditorial && (
            <p className="mt-4 max-w-lg text-sm leading-6 text-black/65 sm:text-base">
              {content.shortDescription}
            </p>
          )}

          {isBubbler && <BubblerModelSelector currentHandle={product.handle} />}
          {content.family && familyPaths && !isBubbler && (
            <FamilySelector
              family={content.family}
              currentHandle={product.handle}
              paths={familyPaths}
              sleek={useRefinedPurchaseLayout}
            />
          )}

          {!showFourStageAlternative && !requiresShippingQuote && !isDiscontinuedRoundBubbler && (
            <VariantPurchaseControls
              fallbackPrice={product.priceRange.minVariantPrice}
              singleFinish={product.handle === BRUSHED_GOLD_RO_TAP_HANDLE ? 'Brushed Gold' : undefined}
              ctaLabel={content.ctas?.primary ?? undefined}
              hideWholeDollarCents={useCompactPurchaseLayout}
              showDispatchCountdown={false}
              sleek={useRefinedPurchaseLayout}
              compactLayout={useCompactPurchaseLayout}
            />
          )}

          {isDiscontinuedRoundBubbler && (
            <div role="status" className="mt-5 rounded-lg border border-black/15 bg-black/[0.03] p-4">
              <p className="text-sm font-semibold text-black">Not available</p>
              <p className="mt-1 text-sm leading-6 text-black/70">
                This model is no longer available. Please explore our other two drinking fountain models using the selector above.
              </p>
            </div>
          )}

          {requiresShippingQuote && (
            <div className="mt-5 rounded-lg border border-brand-blue/25 bg-brand-blue-light/40 p-5">
              <p className="text-sm font-semibold text-black">SKU: EA-WF-RO-13</p>
              <p className="mt-3 text-3xl font-bold text-black">{formatMoney(product.priceRange.minVariantPrice)}</p>
              <p className="mt-1 text-sm text-black/60">Shipping quoted separately</p>
              <h2 className="mt-5 text-lg font-semibold text-black">Contact us for a shipping quote to purchase</h2>
              <p className="mt-2 text-sm leading-6 text-black/75">
                Our team will review your delivery location and freight requirements and provide a shipping quote before you purchase this system.
              </p>
              <a
                href="mailto:info@enviroaqua.com.au?subject=Shipping%20Quote%20-%20500%20LPH%20RO%20Plant"
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brand-blue px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-blue-hover"
              >
                Contact Us for Shipping Quote
              </a>
              <p className="mt-3 text-center text-sm text-black/70">
                Or call <a href="tel:+61287728162" className="font-semibold underline underline-offset-4">(02) 8772 8162</a>
              </p>
            </div>
          )}

          {showFourStageAlternative && (
            <div className="mt-5 rounded-lg border border-black/15 bg-black/[0.03] p-4">
              <p className="text-sm font-semibold text-black">Sold out</p>
              <p className="mt-1 text-sm leading-6 text-black/70">
                This 3-stage UV system is currently unavailable. For the closest
                replacement, choose the upgraded 4-stage whole house system with
                UV and an additional carbon filtration stage.
              </p>
              <Link
                href={FOUR_STAGE_UV_PATH}
                className="mt-3 inline-flex min-h-10 items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-black/85"
              >
                View 4 Stage Whole House Water Filter System | UV
              </Link>
            </div>
          )}

          {packageUpgrade && (
            <div className="mt-5 rounded-lg border border-brand-blue/25 bg-brand-blue-light/40 p-4">
              <p className="text-sm font-semibold text-black">
                Need the complete setup?
              </p>

              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
                {packageUpgrade.tank && packageUpgrade.bund && (
                  <div
                    className="flex shrink-0 items-center gap-2"
                    aria-label="Tank and bund package contents"
                  >
                    <PackageComponentThumbnail component={packageUpgrade.tank} />
                    <span
                      className="text-lg font-semibold text-black/40"
                      aria-hidden="true"
                    >
                      +
                    </span>
                    <PackageComponentThumbnail component={packageUpgrade.bund} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-5 text-black">
                    {packageUpgrade.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-black/75">
                    <span className="font-semibold text-black">
                      {formatMoney(packageUpgrade.price)}
                    </span>{' '}
                    · Save {formatMoney(packageUpgrade.savings)}
                  </p>
                </div>

                <div className="shrink-0 sm:ml-auto">
                  <Link
                    href={packageUpgrade.href}
                    className="inline-flex min-h-10 w-full items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-black/85 sm:w-auto"
                  >
                    View package
                  </Link>
                </div>
              </div>

              {!packageUpgrade.available && (
                <p className="mt-2 text-xs font-medium text-black/55">
                  Package currently unavailable
                </p>
              )}

              {packageUpgrade.componentLink && (
                <p className="mt-3 text-xs leading-5 text-black/60">
                  <Link
                    href={packageUpgrade.componentLink.href}
                    className="font-medium text-brand-blue hover:underline underline-offset-4"
                  >
                    View {packageUpgrade.componentLink.title} separately
                  </Link>
                </p>
              )}
            </div>
          )}

          {!isKitchenTap && !isBubbler && (!isWholeHouseEditorial || content.compliance?.watermark?.status !== 'certified') && (
            <div className="mt-4">
              <CertificationSlot content={content} />
            </div>
          )}
          {isBubbler && content.compliance?.watermark?.status !== 'certified' && (
            <div className="mt-4">
              <CertificationSlot content={content} />
            </div>
          )}


          {!isDiscontinuedRoundBubbler && (
            <>
              <ProductDeliveryInsights
                tier={product.metafields.shipping_tier ?? 'T1'}
                bulky={isBubbler || product.metafields.shipping_tier === 'T6'}
                fountain={isBubbler}
                pickupOnly={product.metafields.shipping_tier === 'T7'}
                quoteOnly={requiresShippingQuote}
                productHandle={product.handle}
              />

              <VariantProductTrustBlock productId={product.id} className={useRefinedPurchaseLayout ? '!mt-4 text-xs text-neutral-500' : undefined} />
            </>
          )}

          {offersInstallPackage(content) && (
            <div className="mt-6 p-4 bg-brand-blue-light border border-brand-blue/30 rounded text-sm text-black">
              Live on the Central Coast NSW? Get this installed by a local
              plumber for $2,299 -{' '}
              <Link
                href="/whole-house-installation-package"
                className="text-brand-blue font-semibold hover:underline underline-offset-4"
              >
                see the install package
              </Link>
              .
            </div>
          )}
        </div>
      </div>

      {!isEditorialBubbler && !isRoundBubbler && !isWholeHouseEditorial && !editorialTapFinish && <HeadlineSpecs specs={content.headlineSpecs} />}
      {editorialTapFinish && (
        <ThreeWayTapSalesSections content={content} finish={editorialTapFinish} finishShowcase={<ThreeWayTapFinishEditorial />} />
      )}
      {(isEditorialBubbler || isRoundBubbler || isWholeHouseEditorial) && (
        <nav aria-label="Jump to product information" className="hidden md:block sticky top-20 z-20 mt-12 border-y border-black/10 bg-white/95 backdrop-blur md:mt-16">
          <div className="mx-auto flex max-w-5xl items-center justify-start gap-6 overflow-x-auto px-1 py-1 sm:justify-center sm:gap-12">
            {[
              ['Description', isWholeHouseEditorial ? 'whole-house-description' : 'fountain-description'],
              ['Specifications', isWholeHouseEditorial ? 'whole-house-specifications' : 'fountain-specifications'],
              ...(content.faq?.length ? [['FAQs', isWholeHouseEditorial ? 'whole-house-faqs' : 'fountain-faqs']] : []),
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`} className="shrink-0 whitespace-nowrap border-b-2 border-transparent px-1 py-3 text-sm font-semibold text-black/70 transition-colors hover:border-brand-blue hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-brand-blue">
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
      {(isEditorialBubbler || isRoundBubbler) && <div className="mt-8 md:mt-0" />}
      {isWholeHouseEditorial ? (
        <WholeHouseFilterDetails content={content} images={galleryImages} />
      ) : isSquareBubbler ? (
        <SquareBubblerDetails content={content} />
      ) : isHdpeBubbler ? (
        <HdpeBubblerDetails content={content} />
      ) : isRoundBubbler ? (
        <RoundBubblerTabs
          description={
            <>
              <ProductOverview description={content.description} shortDescription={content.shortDescription} />
              <ProductFeatures features={content.features} />
              <RecommendedFor items={content.recommendedFor} />
              <ComplianceSection compliance={content.compliance} />
            </>
          }
          specifications={<FullSpecs specs={content.fullSpecs} />}
        />
      ) : editorialTapFinish ? null : (
        <>
          <FullSpecs specs={content.fullSpecs} />
          <ProductOverview
            description={content.description}
            shortDescription={content.shortDescription}
          />
          <ProductFeatures features={content.features} />
          <RecommendedFor items={content.recommendedFor} />
          <ComplianceSection compliance={content.compliance} />
        </>
      )}
      {(isEditorialBubbler || isRoundBubbler) && content.faq && content.faq.length > 0 && (
        <div className="mt-4 md:mt-0">
          <FountainDetailSection id="fountain-faqs" title="FAQs">
            {isEditorialBubbler ? (
          <section className="md:mt-20 md:border-t md:border-black/10 md:pt-16" aria-labelledby="square-bubbler-faq-heading">
            <div className="mx-auto max-w-5xl">
              <div className="mb-9 text-center md:mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/45">Helpful information</p>
                <h2 id="square-bubbler-faq-heading" className="mt-3 text-2xl font-semibold tracking-tight text-black md:text-3xl">
                  Frequently asked questions
                </h2>
                <p className="mt-3 text-sm leading-7 text-black/60">{isHdpeBubbler ? 'Everything you need to know about your granite-look drinking fountain.' : 'Everything you need to know before choosing your water bubbler.'}</p>
              </div>
              <FaqAccordion items={content.faq} variant="minimal" />
            </div>
          </section>
        ) : (
          <section className="md:mt-10 md:border-t md:border-gray-200 md:pt-10">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 md:gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold text-black tracking-tight">
                  Questions about this model
                </h2>
                {subcategory === 'bubblers' && (
                  <p className="mt-3 text-sm text-black/70">
                    For a side-by-side comparison of cooling, cabinet, bottle-fill and location options, see the{' '}
                    <Link href="/commercial-water-bubblers" className="font-semibold text-brand-blue hover:underline underline-offset-4">
                      commercial water bubbler guide
                    </Link>.
                  </p>
                )}
              </div>
              <FaqAccordion items={content.faq} />
            </div>
          </section>
            )}
          </FountainDetailSection>
        </div>
      )}
      {!isEditorialBubbler && !isRoundBubbler && !isWholeHouseEditorial && content.faq && content.faq.length > 0 && (
          <section className="scroll-mt-40 mt-10 border-t border-gray-200 pt-10">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 md:gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold text-black tracking-tight">
                  Questions about this model
                </h2>
                {subcategory === 'bubblers' && (
                  <p className="mt-3 text-sm text-black/70">
                    For a side-by-side comparison of cooling, cabinet, bottle-fill and location options, see the{' '}
                    <Link href="/commercial-water-bubblers" className="font-semibold text-brand-blue hover:underline underline-offset-4">
                      commercial water bubbler guide
                    </Link>.
                  </p>
                )}
              </div>
              <FaqAccordion items={content.faq} />
            </div>
          </section>
      )}
      {subcategory === 'dosing-tanks' && <DosingTankComparison />}

      {!showFourStageAlternative && !requiresShippingQuote && !isDiscontinuedRoundBubbler && (
        <VariantBuyBanner
          fallbackPrice={product.priceRange.minVariantPrice}
          ctaLabel={content.ctas?.primary ?? undefined}
          minimal={isEditorialBubbler || isWholeHouseEditorial || Boolean(editorialTapFinish)}
          heading={isWholeHouseEditorial ? "Bring better water to your home." : Boolean(editorialTapFinish) ? "Complete your kitchen with one sleek tap." : undefined}
        />
      )}

      {isWholeHouseEditorial && <PdpReviewsSlot productHandle={product.handle} />}

      {boughtTogether.length > 0 && (
        <BoughtTogether handles={boughtTogether} />
      )}

      <MoreInCategory
        source={moreSource}
        category={category}
        subcategory={subcategory}
        currentHandle={product.handle}
        subcategoryLabel={subcategoryLabel}
      />

      {!isWholeHouseEditorial && <PdpReviewsSlot productHandle={product.handle} />}

      <BrandTrustStrip category={category} subcategory={subcategory} />

      {!showFourStageAlternative && !requiresShippingQuote && !isDiscontinuedRoundBubbler && (
        <VariantMobileStickyBuyBar
          fallbackPrice={product.priceRange.minVariantPrice}
          title={product.title}
          fallbackThumbnail={product.featuredImage ?? product.images[0] ?? null}
        />
      )}
      </article>
    </VariantSelectionProvider>
  );
}

function PackageComponentThumbnail({
  component,
}: {
  component: PackageComponentPreview;
}) {
  return (
    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-md border border-black/10 bg-white p-1 sm:h-14 sm:w-14">
      {component.image ? (
        <img
          src={component.image.url}
          alt={component.image.altText ?? component.title}
          width={64}
          height={64}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="px-1 text-center text-[9px] leading-tight text-black/55">
          {component.title}
        </span>
      )}
    </div>
  );
}

function formatMoney(money: Money): string {
  const value = Number.parseFloat(money.amount);
  if (!Number.isFinite(value)) return `${money.amount} ${money.currencyCode}`;
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: money.currencyCode,
    minimumFractionDigits: 2,
  }).format(value);
}

function humaniseSlug(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/ And /g, ' & ');
}
