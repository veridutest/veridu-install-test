// A tiny shopping cart used to try Veridu reviews.

/** Sum of price × quantity for every line, in cents. */
export function subtotal(lines) {
    return lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
}

import { discountCents } from './discounts.js';

/** The total in cents after an optional discount code and tax (a rate such as 0.08), rounded to the nearest cent. */
export function total(lines, taxRate = 0, code = '') {
    const sub = subtotal(lines) - discountCents(lines, code);
    return Math.round(sub * (1 + taxRate));
}
