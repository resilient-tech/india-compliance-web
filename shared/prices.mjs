// What India Compliance API credits cost: the website's pricing page and the docs credits page both read this file, so they never disagree.
export const PRICES = {
  // Each price applies only to the credits inside its step; the last step has no end.
  steps: [
    { credits: 10000, price: 0.5 },
    { credits: 40000, price: 0.4 },
    { credits: Infinity, price: 0.3 },
  ],
  gstPercent: 18,
  smallestOrder: 1000,
  orderMultiple: 1000,
  trial: { credits: 500, months: 3 },
  validMonths: 12,
}

const number = new Intl.NumberFormat('en-IN')
const money = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })

export const credits = (n) => number.format(n)
export const rupees = (n) => `₹${money.format(n)}`
// The price of one credit always shows paise: ₹0.50, not ₹0.5.
export const perCredit = (n) => `₹${n.toFixed(2)}`

// The net price, the GST and the total of an order, and the credits bought in each step.
export function order(count) {
  let left = count
  const lines = PRICES.steps.map(({ credits: size, price }) => {
    const taken = Math.min(left, size)
    left -= taken
    return { credits: taken, price, amount: round(taken * price) }
  })
  const net = round(lines.reduce((sum, line) => sum + line.amount, 0))
  const gst = round((net * PRICES.gstPercent) / 100)
  return { count, lines, net, gst, total: round(net + gst) }
}

const round = (n) => Math.round(n * 100) / 100

// Credits each job uses, from the docs' table of what uses a credit. A month of returns for one GSTIN is GSTR-2B (1 or more),
// IMS (6), comparing GSTR-1 (up to 12) and uploading it (5 or more), so about 25.
export const USES = { eInvoice: 1, eInvoiceWithEwaybill: 2, returnsPerGstin: 25 }

// The credits a year for a number of e-Invoices a month and GSTINs that file, and the order that covers them.
export function estimate({ invoices, withEwaybill, gstins }) {
  const perInvoice = withEwaybill ? USES.eInvoiceWithEwaybill : USES.eInvoice
  const needed = 12 * (invoices * perInvoice + gstins * USES.returnsPerGstin)
  const buy = Math.max(PRICES.smallestOrder, Math.ceil(needed / PRICES.orderMultiple) * PRICES.orderMultiple)
  return { needed, buy, ...order(buy) }
}

// The order the docs credits page works through; its screenshots show the same order.
export const EXAMPLE_ORDER = 20000

// The price steps as a Markdown table, with the credits and amount of each step in the example order.
function stepTable(count) {
  const { lines, net, gst, total } = order(count)
  const names = [`First ${credits(PRICES.steps[0].credits)}`, `Next ${credits(PRICES.steps[1].credits)}`, 'All after that']
  const rows = PRICES.steps.map(({ price }, i) => `| ${names[i]} | ${perCredit(price)} | ${lines[i].credits ? `${credits(lines[i].credits)} credits, ${rupees(lines[i].amount)}` : ''} |`)
  return [
    `| Credits | Price of 1 credit | In an order of ${credits(count)} |`,
    '| --- | --- | --- |',
    ...rows,
    `| Net amount | | ${rupees(net)} |`,
    `| GST at ${PRICES.gstPercent}% | | ${rupees(gst)} |`,
    `| **Amount payable** | | **${rupees(total)}** |`,
  ].join('\n')
}

// The values a Markdown page can quote as %price.<name>%; the docs fill them in before the page is parsed.
export const FACTS = {
  'first-step': credits(PRICES.steps[0].credits),
  'second-step': credits(PRICES.steps[1].credits),
  'first-price': perCredit(PRICES.steps[0].price),
  'second-price': perCredit(PRICES.steps[1].price),
  'last-price': perCredit(PRICES.steps[2].price),
  gst: `${PRICES.gstPercent}%`,
  'smallest-order': credits(PRICES.smallestOrder),
  'smallest-order-total': rupees(order(PRICES.smallestOrder).total),
  'order-multiple': credits(PRICES.orderMultiple),
  'trial-credits': credits(PRICES.trial.credits),
  'trial-months': String(PRICES.trial.months),
  'valid-months': String(PRICES.validMonths),
  'example-order': credits(EXAMPLE_ORDER),
  table: stepTable(EXAMPLE_ORDER),
}

// Replaces each %price.<name>% with its value, and stops the build on a name this file does not have.
export function fillPrices(markdown, file = 'a page') {
  return markdown.replace(/%price\.([a-z-]+)%/g, (_, name) => {
    if (!(name in FACTS)) throw new Error(`${file} quotes %price.${name}%, which shared/prices.mjs does not have`)
    return FACTS[name]
  })
}
