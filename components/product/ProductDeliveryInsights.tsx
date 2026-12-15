'use client';

import Link from 'next/link';
import { PackageCheck, Truck } from 'lucide-react';
import type { ShippingTier } from '@/types/product';
import { useVariantSelection } from './VariantSelectionProvider';
import { ShippingEstimator } from './ShippingEstimator';

const CHEMICAL_FREIGHT_VARIANTS = new Set([
  'gid://shopify/ProductVariant/67599961719105',
  'gid://shopify/ProductVariant/51727046672705',
  'gid://shopify/ProductVariant/67599961817409',
  'gid://shopify/ProductVariant/51727049457985',
  'gid://shopify/ProductVariant/51727049556289',
  'gid://shopify/ProductVariant/67599709765953',
  'gid://shopify/ProductVariant/67599710486849',
  'gid://shopify/ProductVariant/67599710519617',
  'gid://shopify/ProductVariant/67599710716225',
  'gid://shopify/ProductVariant/67599711600961',
  'gid://shopify/ProductVariant/67599711666497',
  'gid://shopify/ProductVariant/67600069427521',
  'gid://shopify/ProductVariant/67600069460289',
  'gid://shopify/ProductVariant/67600069493057',
  'gid://shopify/ProductVariant/67600069525825',
]);

interface ProductDeliveryInsightsProps {
  tier: ShippingTier;
  bulky?: boolean;
  fountain?: boolean;
  pickupOnly?: boolean;
  quoteOnly?: boolean;
  productHandle?: string;
}

export function ProductDeliveryInsights({
  tier, fountain = false, pickupOnly = false, quoteOnly = false,
}: ProductDeliveryInsightsProps) {
  const { selectedVariant } = useVariantSelection();
  const chemicalFreight = CHEMICAL_FREIGHT_VARIANTS.has(selectedVariant.id);
  const inStock = selectedVariant.availableForSale &&
    (selectedVariant.quantityAvailable == null || selectedVariant.quantityAvailable > 0);

  return (
    <section aria-label="Dispatch and shipping"
      className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white text-[13px] leading-5 text-slate-800">
      <div className="px-3.5 py-3 sm:px-4">
        <div className="flex items-start gap-2.5">
          <PackageCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-sky-800" />
          <div className="min-w-0 flex-1">
            <h2 className="text-[13px] font-semibold text-slate-950">Fast dispatch from Wyong, NSW</h2>
            <p className="mt-0.5 text-[12px] leading-[18px] text-slate-600">
              {pickupOnly
                ? 'Free collection from Wyong, NSW. We’ll notify you when ready.'
                : !inStock
                  ? 'Dispatch timing confirmed when stock is available.'
                  : 'Order before 12pm on a business day for same-day dispatch.  After 12pm will be next business day.'}
            </p>
          </div>
        </div>
        {fountain && !pickupOnly && !quoteOnly && (
          <div className="mt-3 flex items-start gap-2.5 border-t border-slate-100 pt-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
              <Truck aria-hidden="true" className="h-4 w-4 text-slate-700" />
            </span>
            <div className="min-w-0">
              <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <strong className="text-[13px] font-bold tracking-tight text-slate-950">Free shipping Australia wide</strong>
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                Some remote areas may incur an additional shipping fee. If this applies to your order, we&apos;ll contact you before fulfilment.
              </p>
            </div>
          </div>
        )}
      </div>

      {chemicalFreight && !pickupOnly && !quoteOnly && (
        <div className="border-t border-slate-100 px-3.5 py-3 sm:px-4">
          <h2 className="text-[13px] font-semibold text-slate-950">Metropolitan delivery</h2>
          <p className="mt-1 text-xs text-slate-600">Check your postcode for delivery pricing.</p>
          <ShippingEstimator key={selectedVariant.id} variantId={selectedVariant.id} tier={tier} compact />
          <h2 className="mt-3 text-[13px] font-semibold text-slate-950">Regional &amp; remote delivery</h2>
          <p className="mt-1 text-xs text-slate-600">
            Due to the size of this product, please <Link href="/contact/" className="font-semibold underline underline-offset-2">contact our team</Link> for a personalised freight quote before placing your order.
          </p>
        </div>
      )}

      {(pickupOnly || quoteOnly) && (
        <div className="border-t border-slate-100 px-3.5 py-3 sm:px-4">
          {pickupOnly ? (
            <p className="text-xs text-slate-600">
              Need delivery instead? <Link href="/contact/" className="font-semibold underline underline-offset-2">Contact us</Link> for options.
            </p>
          ) : (
            <p className="text-xs text-slate-600">
              Specialist freight is quoted separately. <Link href="/contact/" className="font-semibold underline underline-offset-2">Contact us</Link> for delivery pricing.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
