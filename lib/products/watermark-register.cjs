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

function applyWatermarkRegister(catalog, today = new Date().toISOString().slice(0, 10)) {
  const patched = { ...catalog };
  for (const [handle, entry] of Object.entries(catalog)) {
    const record = getWatermarkRegisterRecord(handle);
    if (!record) continue;
    const verified = getVerifiedWatermarkRecord(handle, today);
    const specs = (entry.fullSpecs ?? []).filter(row => !/watermark/i.test(row.label) && !(record.wels?.status === 'expired' && /^wels$/i.test(row.label)));
    if (verified) {
      specs.push(
        { label: 'WaterMark certification', value: 'Verified model record' },
        { label: 'WaterMark model', value: verified.model },
        { label: 'WaterMark licence number', value: verified.licence },
        { label: 'WaterMark standard', value: verified.certificate.standard },
        { label: 'WaterMark certifier', value: verified.certificate.certifier },
        { label: 'WaterMark valid until', value: verified.certificate.validUntil },
      );
    } else {
      specs.push({ label: 'WaterMark certification', value: 'Verification incomplete' });
    }
    if (record.wels?.status === 'expired') {
      specs.push({ label: 'WELS', value: 'Previous registration expired; confirm current registration before ordering' });
    }
    patched[handle] = {
      ...entry,
      fullSpecs: specs,
      compliance: {
        ...entry.compliance,
        watermark: {
          status: verified ? 'certified' : 'pending',
          licenceNumber: verified?.licence ?? null,
          specificationNumber: verified?.certificate.standard ?? null,
          manufacturerModel: verified?.model ?? null,
          certifier: verified?.certificate.certifier ?? null,
          validUntil: verified?.certificate.validUntil ?? null,
        },
        note: !verified && record.status === 'certified'
          ? 'The previously verified WaterMark record has expired or requires further review. Contact us for current documentation before installation.'
          : record.publicNote,
      },
    };
  }
  return patched;
}

module.exports = { getWatermarkRegisterRecord, getVerifiedWatermarkRecord, applyWatermarkRegister };
