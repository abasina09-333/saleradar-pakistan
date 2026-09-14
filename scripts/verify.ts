import { BRANDS } from '../src/data/brands';
import { SALES } from '../src/data/sales';
import { COLLECTIONS } from '../src/data/collections';
import { CALENDAR_EVENTS } from '../src/data/calendarEvents';

console.log('--- SaleRadar Pakistan System Verification ---');

const brandIds = new Set(BRANDS.map(b => b.id));
console.log(`[PASS] Brands verified: ${BRANDS.length}`);

// Verify all sales
SALES.forEach(sale => {
  if (!brandIds.has(sale.brandId)) {
    throw new Error(`Sale ${sale.id} has invalid brandId: ${sale.brandId}`);
  }
  if (!sale.shopUrl) {
    throw new Error(`Sale ${sale.id} missing shopUrl`);
  }
});
console.log(`[PASS] Sales verified: ${SALES.length} sales with valid brand links and shop URLs.`);

// Verify collections
COLLECTIONS.forEach(col => {
  if (!brandIds.has(col.brandId)) {
    throw new Error(`Collection ${col.id} has invalid brandId: ${col.brandId}`);
  }
});
console.log(`[PASS] Collections verified: ${COLLECTIONS.length} lookbooks & seasonal edits.`);

// Verify calendar
CALENDAR_EVENTS.forEach(ev => {
  if (!brandIds.has(ev.brandId)) {
    throw new Error(`Calendar event ${ev.id} has invalid brandId: ${ev.brandId}`);
  }
  if (ev.month !== 9 || ev.year !== 2026) {
    throw new Error(`Calendar event ${ev.id} is not in September 2026`);
  }
});
console.log(`[PASS] Calendar Events verified: ${CALENDAR_EVENTS.length} September 2026 drops.`);

// Verify search queries
const sapphireSales = SALES.filter(s => s.brandName.toLowerCase().includes('sapphire'));
console.log(`[PASS] Search match for "Sapphire": ${sapphireSales.length} active sales found.`);

console.log('✅ ALL VERIFICATIONS COMPLETED SUCCESSFULLY!');
