const register = require('../../data/watermark-certification-register.json');

function getWatermarkRegisterRecord(handle) {
  return Object.hasOwn(register.products, handle) ? register.products[handle] : null;
}

function getVerifiedWatermarkRecord(handle, today = new Date().toISOString().slice(0, 10)) {
  const entry = getWatermarkRegisterRecord(handle);
  if (entry?.status !== 'certified' || entry.evidence.length !== 1) return null;
  const { licence, model } = entry.evidence[0];
  const certificate = register.certificates[licence];
  if (!certificate || !model || certificate.validUntil < today) return null;
  return { entry, certificate, licence, model };
}

// Merchant-confirmed certification is a distinct listing decision, not an
// independently matched record. No licence, model or expiry is fabricated.
function hasPublicWatermarkClaim(handle, today = new Date().toISOString().slice(0, 10)) {
  return Boolean(getVerifiedWatermarkRecord(handle, today) || getWatermarkRegisterRecord(handle)?.merchantConfirmed === true);
}

const certificationText = /watermark|\bwels\b|\bcertifica(?:tion|tions|te|tes)\b|\bcertified\b|\bverification incomplete\b/i;
function removeReviewCopy(entry) {
  const clean = value => typeof value === 'string'
    ? value.replace(/, supplier-listed model \(confirm current registration and supplied variant\)/gi, '')
      .replace(/, supplier-listed shower model \(confirm exact configuration\)/gi, '')
    : value;
  return {
    ...entry,
    description: clean(entry.description),
    shortDescription: clean(entry.shortDescription),
    features: entry.features?.filter(x => !certificationText.test(x)),
    recommendedFor: entry.recommendedFor?.filter(x => !certificationText.test(x)),
    headlineSpecs: entry.headlineSpecs?.filter(row => !certificationText.test(row.label)),
    faq: entry.faq?.filter(row => !certificationText.test(row.q) && !certificationText.test(row.a)),
  };
}

function applyWatermarkRegister(catalog, today = new Date().toISOString().slice(0, 10)) {
  const patched = { ...catalog };
  for (const [handle, entry] of Object.entries(catalog)) {
    const record = getWatermarkRegisterRecord(handle);
    if (!record) {
      const safetyNote = entry.compliance?.note?.replace(/^Chemical dosing vessel - WaterMark does not apply\. /, '');
      const restriction = /^(premium-ro-filter-tap-sus304-nsf-approved-in-black-nickel-and-gold|premium-water-filter-faucet-tap-reverse-osmosis-drinking-ro-nsf|tall-29cm-round-basin-mixer-tap-in-matte-black-or-polished-chrome)$/.test(handle)
        ? 'For off-mains, caravan, off-grid or removable installations only. Do not permanently connect to mains drinking water supply.' : safetyNote;
      let next = entry;
      if (handle === 'pull-down-modern-kitchen-tap-mixer-in-brushed-nickel') {
        const wels = /\bwels\b/i;
        next = {
          ...entry,
          description: entry.description.replace(/\n\n## WELS 5-Star Water Efficiency[\s\S]*?(?=\n\n## )/, '').replace(/\n- Mid-range to high-end builds wanting WELS 5-star water efficiency/, ''),
          shortDescription: entry.shortDescription.replace(' WELS 5-star water-efficient rating.', ''),
          tags: entry.tags?.filter(x => !wels.test(x)),
          features: entry.features?.filter(x => !wels.test(x)),
          fullSpecs: entry.fullSpecs?.filter(x => !wels.test(x.label)),
          headlineSpecs: entry.headlineSpecs?.filter(x => !wels.test(x.label)),
          recommendedFor: entry.recommendedFor?.filter(x => !wels.test(x)),
          seo: { ...entry.seo, title: entry.seo.title.replace(', WELS 5★', ''), description: entry.seo.description.replace(', WELS 5-star water-efficient rating', '') },
        };
      } else if (handle === 'whole-house-water-filter-replacement-set-3-stage-5-micron-20-x-4-5') {
        next = { ...entry, recommendedFor: entry.recommendedFor?.map(x => x.replace('premium, WaterMark, or deluxe', 'premium or deluxe')) };
      }
      patched[handle] = { ...next, compliance: { ...entry.compliance, watermark: null, note: restriction ?? null } };
      continue;
    }
    const verified = getVerifiedWatermarkRecord(handle, today);
    const merchantConfirmed = record.merchantConfirmed === true;
    const publicClaim = Boolean(verified || merchantConfirmed);
    const specs = (entry.fullSpecs ?? []).filter(row => !/watermark/i.test(row.label) && !(record.wels?.status === 'expired' && /^wels$/i.test(row.label)) && (publicClaim || !certificationText.test(row.label)));
    if (verified) {
      specs.push(
        { label: 'WaterMark certification', value: 'Certified' },
        { label: 'WaterMark model', value: verified.model },
        { label: 'WaterMark licence number', value: verified.licence },
        { label: 'WaterMark standard', value: verified.certificate.standard },
        { label: 'WaterMark certifier', value: verified.certificate.certifier },
      );
    } else if (merchantConfirmed) {
      specs.push({ label: 'WaterMark certification', value: 'Certified' });
    }
    const publicEntry = publicClaim ? { ...entry, faq: entry.faq?.map(row => ({ ...row, a: row.a.replace(' You can verify its certification through the WaterMark database.', '') })) } : removeReviewCopy(entry);
    patched[handle] = {
      ...publicEntry,
      ...(merchantConfirmed ? {
        faq: entry.faq?.map(row => /watermark/i.test(row.q) ? { ...row, a: record.publicNote } : row),
        recommendedFor: entry.recommendedFor?.map(v => v.replace('where the plumber can confirm the exact product and applicable certification requirements', 'requiring a WaterMark certified product')),
      } : {}),
      fullSpecs: specs,
      compliance: {
        ...entry.compliance,
        watermark: publicClaim ? {
          status: 'certified',
          licenceNumber: verified?.licence ?? null,
          specificationNumber: verified?.certificate.standard ?? null,
          manufacturerModel: verified?.model ?? null,
          certifier: verified?.certificate.certifier ?? null,
          validUntil: verified?.certificate.validUntil ?? null,
        } : null,
        note: publicClaim ? record.publicNote : null,
      },
    };
  }
  return patched;
}

module.exports = { getWatermarkRegisterRecord, getVerifiedWatermarkRecord, hasPublicWatermarkClaim, applyWatermarkRegister };
