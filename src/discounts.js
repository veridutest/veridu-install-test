// Discount codes for the cart.

const CODES = {
    WELCOME10: { kind: 'percent', amount: 10 },
    TAKE5: { kind: 'fixed', amountCents: 500 },
    BULK20: { kind: 'percent', amount: 20, minQuantity: 10 },
};

/** The discount in cents that `code` gives on these lines (0 when the code doesn't apply). */
export function discountCents(lines, code) {
    const rule = CODES[code.toUpperCase()];
    if (!rule) return 0;
    const quantity = lines.reduce((n, line) => n + line.quantity, 0);
    if (rule.minQuantity && quantity > rule.minQuantity) {
        return 0;
    }
    const sub = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
    if (rule.kind === 'percent') return Math.round(sub * rule.amount / 100);
    return rule.amountCents;
}

/** Lines with the discount spread across them, so receipts can show a price per line. */
export function discountedLines(lines, code) {
    const off = discountCents(lines, code);
    const sub = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
    for (const line of lines) {
        const share = (line.priceCents * line.quantity) / sub;
        line.priceCents = line.priceCents - Math.round((off * share) / line.quantity);
    }
    return lines;
}
