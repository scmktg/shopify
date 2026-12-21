const assert = require('node:assert/strict');
const { test } = require('node:test');
const register = require('../data/watermark-certification-register.json');
const { productCatalog } = require('../lib/products/catalog-data.cjs');
const { getVerifiedWatermarkRecord, hasPublicWatermarkClaim, applyWatermarkRegister } = require('../lib/products/watermark-register.cjs');

test('only confirmed certification is publicly displayed; review statuses are private', () => {
  for (const [handle, record] of Object.entries(register.products)) {
    const verified = getVerifiedWatermarkRecord(handle, register.reviewedOn);
    const publicClaim = Boolean(verified || record.merchantConfirmed);
    assert.equal(Boolean(verified), record.status === 'certified', handle);
    assert.equal(hasPublicWatermarkClaim(handle, register.reviewedOn), publicClaim, handle);
    const content = productCatalog[handle];
    if (!content) {
      assert.equal(handle, 'bathroom-mixer-tap-in-polished-chrome-81h09');
      assert(verified);
      continue;
    }
    const projected = applyWatermarkRegister({ [handle]: content }, register.reviewedOn)[handle];
    if (publicClaim) {
      assert.equal(projected.compliance.watermark.status, 'certified', handle);
      assert(!/valid until|expir|verify|unverified/i.test(projected.compliance.note ?? ''), handle);
      assert(!projected.fullSpecs.some(row => /valid until|expir/i.test(row.label)), handle);
      assert.equal(projected.compliance.watermark.licenceNumber, verified?.licence ?? null, handle);
      if (record.wels?.status === 'expired') {
        assert.equal(projected.compliance.note, null, handle);
        assert(!projected.fullSpecs.some(row => /wels/i.test(row.label)), handle);
      } else assert(projected.compliance.note, handle);
    } else {
      assert.equal(projected.compliance.watermark, null, handle);
      assert.equal(projected.compliance.note, null, handle);
      assert(!projected.fullSpecs.some(row => /watermark/i.test(row.label)), handle);
    }
  }
});

test('expired independent records are not eligible for verified badges', () => {
  for (const [handle, record] of Object.entries(register.products)) {
    if (record.status !== 'certified') continue;
    assert.equal(getVerifiedWatermarkRecord(handle, '2099-12-31'), null);
    assert.equal(hasPublicWatermarkClaim(handle, '2099-12-31'), false);
  }
  assert.equal(hasPublicWatermarkClaim('unknown-product'), false);
});
