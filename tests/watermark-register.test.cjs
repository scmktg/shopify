const assert = require('node:assert/strict');
const { test } = require('node:test');
const register = require('../data/watermark-certification-register.json');
const { productCatalog } = require('../lib/products/catalog-data.cjs');
const { getVerifiedWatermarkRecord, applyWatermarkRegister } = require('../lib/products/watermark-register.cjs');

test('all reviewed products have the same model-level status as the register', () => {
  for (const [handle, record] of Object.entries(register.products)) {
    const verified = getVerifiedWatermarkRecord(handle, register.reviewedOn);
    assert.equal(Boolean(verified), record.status === 'certified', handle);
    const content = productCatalog[handle];
    if (!content) {
      // Shopify-native product uses the same register on its fallback route.
      assert.equal(handle, 'bathroom-mixer-tap-in-polished-chrome-81h09');
      assert(verified);
      continue;
    }
    const projected = applyWatermarkRegister({ [handle]: content }, register.reviewedOn)[handle];
    assert.equal(projected.compliance.watermark.status, record.status, handle);
    assert.equal(projected.compliance.watermark.licenceNumber, verified?.licence ?? null, handle);
    if (verified) assert.equal(projected.compliance.watermark.specificationNumber, verified.certificate.standard, handle);
    else assert(!projected.fullSpecs.some(row => /watermark licence/i.test(row.label)), handle);
    assert(projected.compliance.note, handle);
  }
});

test('expired records are not eligible for verified badges', () => {
  for (const [handle, record] of Object.entries(register.products)) {
    if (record.status !== 'certified') continue;
    assert.equal(getVerifiedWatermarkRecord(handle, '2099-12-31'), null);
  }
  assert.equal(getVerifiedWatermarkRecord('unknown-product'), null);
});
