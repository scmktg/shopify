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
    if (!record) continue;
    const verified = getVerifiedWatermarkRecord(handle, today);
    const merchantConfirmed = record.merchantConfirmed === true;
    const publicClaim = Boolean(verified || merchantConfirmed);
    const specs = (entry.fullSpecs ?? []).filter(row => !/watermark/i.test(row.label) && !(record.wels?.status === 'expired' && /^wels$/i.test(row.label)) && (publicClaim || !certificationText.test(row.label)));
    if (verified) {
      specs.push(
        { label: 'WaterMark certification', value: 'Verified model record' },
        { label: 'WaterMark model', value: verified.model },
        { label: 'WaterMark licence number', value: verified.licence },
        { label: 'WaterMark standard', value: verified.certificate.standard },
        { label: 'WaterMark certifier', value: verified.certificate.certifier },
        { label: 'WaterMark valid until', value: verified.certificate.validUntil },
      );
    } else if (merchantConfirmed) {
      specs.push({ label: 'WaterMark certification', value: 'Certified' });
    }
    if (record.wels?.status === 'expired') {
      specs.push({ label: 'WELS', value: 'Previous registration expired; confirm current registration before ordering' });
    }
    const publicEntry = publicClaim ? entry : removeReviewCopy(entry);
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
