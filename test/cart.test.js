import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtotal, total } from '../src/cart.js';

const lines = [{ priceCents: 1000, quantity: 2 }, { priceCents: 250, quantity: 4 }];

test('subtotal adds every line', () => {
    assert.equal(subtotal(lines), 3000);
});

test('total adds tax and rounds to the cent', () => {
    assert.equal(total(lines, 0.08), 3240);
});
