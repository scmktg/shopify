'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Money } from '@/types/product';
import {
  AddToCartButton,
  type CompanionPurchaseItem,
} from '@/components/cart/AddToCartButton';
import { ZipMessaging } from '@/components/payments/ZipMessaging';
import { PriceDisplay } from './PriceDisplay';
import { useVariantSelection } from './VariantSelectionProvider';
import { ColourSwatch } from './ColourSwatch';
import { isColourOptionName } from '@/lib/products/colourSwatches';
import { VariantDispatchCountdown } from './VariantDispatchCountdown';

interface VariantPurchaseControlsProps {
  fallbackPrice: Money;
  ctaLabel?: string;
  companion?: CompanionPurchaseItem | null;
  /** Explicit finish for legacy single-variant listings without a Shopify Colour option. */
  singleFinish?: string;
  offerInstallationAssistance?: boolean;
  showDispatchCountdown?: boolean;
  hideWholeDollarCents?: boolean;
  sleek?: boolean;
  compactLayout?: boolean;
  /** Optional merchandising label, displayed only for a valid discounted variant. */
  saleLabel?: string;
}

export function VariantPurchaseControls({
  fallbackPrice,
  ctaLabel,
  companion = null,
  singleFinish,
  offerInstallationAssistance = false,
  showDispatchCountdown = true,
  hideWholeDollarCents = false,
  sleek = false,
  compactLayout = false,
  saleLabel,
}: VariantPurchaseControlsProps) {
  const {
    variants,
    selectedVariant,
    optionNames,
    selectedOptions,
    selectOption,
  } = useVariantSelection();
  const [hasBackorder, setHasBackorder] = useState(false);

  const price = selectedVariant.price ?? fallbackPrice;
  const compareAt = selectedVariant.compareAtPrice;
  const savings = computeSavings(price, compareAt, hideWholeDollarCents);

  return (
    <>
      {saleLabel && savings && compareAt && selectedVariant.availableForSale ? (
        <div className="mt-5 border-t border-neutral-200 pt-5">
          <p className="inline-flex items-center rounded-full bg-brand-blue-light px-3 py-1.5 text-xs font-semibold leading-5 text-brand-blue sm:text-sm">{saleLabel}</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:gap-x-4">
            <span className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.045em] text-neutral-900 tabular-nums sm:text-[2.85rem]">
              {formatOfferPrice(price, hideWholeDollarCents)}
            </span>
            <span className="text-base font-normal text-neutral-500 sm:text-lg">
              Normally <s className="line-through">{formatOfferPrice(compareAt, hideWholeDollarCents)}</s>
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            {saleLabel === 'Warehouse Relocation Sale' ? (
              <>As we prepare to move to our new, larger warehouse in Charmhaven, we're offering <strong className="font-semibold text-brand-blue">{savings.amount} off this system</strong> to help reduce the stock we need to relocate. This special price is available until our move is complete. <Link href="/warehouse-relocation" className="font-medium text-brand-blue underline underline-offset-2 hover:text-brand-blue-hover">Learn more about our move</Link>.</>
            ) : (
              <strong className="font-semibold text-brand-blue">Save {savings.amount}</strong>
            )}
          </p>
          <ZipMessaging money={price} className="mt-3 [zoom:0.85]" />
        </div>
      ) : (
        <div className={compactLayout ? "mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-neutral-200 pt-4" : sleek ? "mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-neutral-200 pt-5" : "mt-4 flex items-baseline justify-between gap-4 flex-wrap"}>
          <div className="flex items-baseline gap-2 flex-wrap">
            <PriceDisplay
              money={price}
              hideWholeDollarCents={hideWholeDollarCents}
              className={compactLayout ? "text-[2.2rem] font-semibold leading-none tracking-[-0.04em] text-neutral-900" : sleek ? "text-[2.5rem] font-semibold leading-none tracking-[-0.045em] text-neutral-900" : "text-3xl md:text-4xl font-bold text-black tracking-tight"}
            />
            {compareAt && (
              <s className="ml-2 text-base text-black/60">
                <PriceDisplay money={compareAt} hideWholeDollarCents={hideWholeDollarCents} />
              </s>
            )}
            {savings && (
              <span className="text-sm font-semibold text-brand-blue">
                Save {savings.amount} ({savings.percent}%)
              </span>
            )}
          </div>
          <ZipMessaging money={price} className={compactLayout ? "shrink-0 self-center [zoom:0.85]" : "shrink-0 self-center"} />
        </div>
      )}

      {singleFinish && variants.length === 1 && optionNames.length === 0 && (
        <fieldset className="mt-6" aria-label="Product finish">
          <legend className="text-sm font-semibold text-black">Finish: <span className="font-normal text-black/70">{singleFinish}</span></legend>
          <span className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-black bg-white px-3 py-2 text-sm font-semibold text-black" aria-current="true">
            <ColourSwatch value={singleFinish} selected />
            {singleFinish}
          </span>
        </fieldset>
      )}

      {variants.length > 1 && optionNames.length > 0 && (
        <div className="mt-6 space-y-4" aria-label="Product options">
          {optionNames.map((name) => {
            const values = Array.from(
              new Set(
                variants
                  .map(
                    (variant) =>
                      variant.selectedOptions.find(
                        (option) => option.name === name,
                      )?.value,
                  )
                  .filter((value): value is string => Boolean(value)),
              ),
            );

            return (
              <fieldset key={name}>
                <legend className="text-sm font-semibold text-black">
                  {titleCaseVariantOption(normaliseOptionName(name))}:{' '}
                  <span className="font-normal text-black/70">
                    {titleCaseVariantOption(selectedOptions.get(name) ?? '')}
                  </span>
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {values.map((value) => {
                    const selected = selectedOptions.get(name) === value;
                    const candidates = variants.filter((variant) =>
                      variant.selectedOptions.some(
                        (option) =>
                          option.name === name && option.value === value,
                      ),
                    );
                    const available = candidates.some(
                      (variant) => variant.availableForSale,
                    );

                    const colourOption = isColourOptionName(name);

                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => selectOption(name, value)}
                        aria-pressed={selected}
                        aria-label={`${titleCaseVariantOption(normaliseOptionName(name))}: ${titleCaseVariantOption(value)}`}
                        className={
                          colourOption
                            ? selected
                              ? 'inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-black bg-white px-3 py-2 text-sm font-semibold text-black cursor-pointer'
                              : 'inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-black hover:border-black cursor-pointer transition-colors'
                            : selected
                              ? 'min-h-11 rounded-md border-2 border-black bg-black px-4 py-2 text-sm font-semibold text-white cursor-pointer'
                              : available
                                ? 'min-h-11 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-black hover:border-black cursor-pointer transition-colors'
                                : 'min-h-11 rounded-md border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-black/45 line-through cursor-pointer'
                        }
                      >
                        {colourOption && (
                          <ColourSwatch
                            value={value}
                            selected={selected}
                            unavailable={!available}
                          />
                        )}
                        <span
                          className={
                            !available && !colourOption ? 'line-through' : ''
                          }
                        >
                          {titleCaseVariantOption(value)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}
        </div>
      )}

      <div className={compactLayout ? "mt-4" : sleek ? "mt-5" : "mt-6"}>
        <AddToCartButton
          variantId={selectedVariant.id}
          available={selectedVariant.availableForSale}
          inventoryQuantity={selectedVariant.quantityAvailable}
          companion={companion}
          onBackorderChange={setHasBackorder}
          integratedStockStatus
          label={ctaLabel}
          enableBuyNow
          offerInstallationAssistance={offerInstallationAssistance}
        />
        {selectedVariant.availableForSale &&
          showDispatchCountdown && <VariantDispatchCountdown hasBackorder={hasBackorder} />}
      </div>
    </>
  );
}

/** Format option labels without changing the Shopify values used for selection. */
function titleCaseVariantOption(value: string): string {
  return value.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function normaliseOptionName(name: string): string {
  if (name.toLowerCase() === 'color') return 'Colour';
  return name;
}

function formatOfferPrice(money: Money, hideWholeDollarCents: boolean): string {
  const amount = Number(money.amount);
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: money.currencyCode,
    ...(hideWholeDollarCents && Number.isInteger(amount) ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}),
  }).format(amount);
}

function computeSavings(
  current: Money,
  compareAt: Money | null,
  hideWholeDollarCents = false,
): { amount: string; percent: number } | null {
  if (!compareAt || compareAt.currencyCode !== current.currencyCode) return null;
  const currentValue = Number.parseFloat(current.amount);
  const compareValue = Number.parseFloat(compareAt.amount);
  if (!Number.isFinite(currentValue) || !Number.isFinite(compareValue)) {
    return null;
  }
  const diff = compareValue - currentValue;
  if (diff <= 0) return null;
  const formatted = new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: current.currencyCode,
    ...(hideWholeDollarCents && Number.isInteger(diff) ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}),
  }).format(diff);
  return {
    amount: formatted,
    percent: Math.round((diff / compareValue) * 100),
  };
}
