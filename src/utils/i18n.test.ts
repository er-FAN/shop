import test from 'node:test';
import assert from 'node:assert/strict';
import { DEPARTMENTS, DELIVERY_METHODS, PAYMENT_METHODS } from '../data/commerce';
import { PRODUCTS } from '../data/products';
import { DELIVERY_FA, DEPARTMENT_FA, PAYMENT_FA, PRODUCT_NAME_FA } from '../i18n/faCatalog';
import {
  formatPrice,
  getLocalizedPriceParts,
  localizeDigits,
  toPersianDigits,
} from './i18n';

test('toPersianDigits and localizeDigits convert ASCII digits cleanly', () => {
  assert.equal(toPersianDigits('2026-09-14'), '۲۰۲۶-۰۹-۱۴');
  assert.equal(localizeDigits(42, 'fa'), '۴۲');
  assert.equal(localizeDigits(42, 'en'), '42');
});

test('formatPrice and getLocalizedPriceParts support EN and FA formatting', () => {
  assert.equal(formatPrice(46000, 'en'), '$460');
  assert.equal(formatPrice(1450, 'en'), '$14.50');
  assert.equal(formatPrice(46000, 'fa'), '۴۶۰ دلار');
  assert.equal(formatPrice(129000, 'fa'), '۱٬۲۹۰ دلار');
  assert.deepEqual(getLocalizedPriceParts(129000, 'fa'), {
    symbol: 'دلار',
    whole: '۱٬۲۹۰',
    fraction: '۰۰',
  });
});

test('Persian catalog covers all 8 departments, 5 deliveries, 7 payments, and all 36 products', () => {
  for (const dept of DEPARTMENTS) {
    assert.ok(DEPARTMENT_FA[dept.name]?.name, `Missing FA department: ${dept.name}`);
  }
  for (const method of DELIVERY_METHODS) {
    assert.ok(DELIVERY_FA[method.id]?.name, `Missing FA delivery: ${method.id}`);
  }
  for (const payment of PAYMENT_METHODS) {
    assert.ok(PAYMENT_FA[payment.id]?.name, `Missing FA payment: ${payment.id}`);
  }
  for (const product of PRODUCTS) {
    assert.ok(PRODUCT_NAME_FA[product.id], `Missing FA product name: ${product.id}`);
  }
});
