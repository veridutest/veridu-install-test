import { test } from 'node:test';
import assert from 'node:assert/strict';
import { discountCents, discountedLines } from '../src/discounts.js';
import { total } from '../src/cart.js';

const lines = () => [{ priceCents: 1000, quantity: 2 }, { priceCents: 250, quantity: 4 }];

test('a percent code takes that share off', () => {
    assert.equal(discountCents(lines(), 'welcome10'), 300);
});

test('a fixed code takes its amount off', () => {
    assert.equal(discountCents(lines(), 'TAKE5'), 500);
});

test('an unknown code gives nothing', () => {
    assert.equal(discountCents(lines(), 'NOPE'), 0);
});

test('total applies the code before tax', () => {
    assert.equal(total(lines(), 0.08, 'WELCOME10'), 2916);
});

test('discounted lines add up to the discounted subtotal', () => {
    const out = discountedLines(lines(), 'TAKE5');
    assert.equal(out.reduce((s, l) => s + l.priceCents * l.quantity, 0), 2500);
});
