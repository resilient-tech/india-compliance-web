---
layout: home
title: Pricing
cardTitle: The app is free. You pay only for portal requests.
description: India Compliance is free and open source. Requests to the government portals use credits, with a free trial and lower prices as you buy more. On Frappe Cloud, API access is included.
---

<script setup>
import { PRICES, USES, credits, estimate, perCredit, rupees } from '../shared/prices.mjs'
import { GITHUB } from './.vitepress/links.mjs'
import { DOCS, LINKS } from './.vitepress/links.mjs'

const [first, second, last] = PRICES.steps
const stepRows = [
  { name: `First ${credits(first.credits)} credits`, price: perCredit(first.price) },
  { name: `Next ${credits(second.credits)} credits`, price: perCredit(second.price) },
  { name: 'Every credit after that', price: perCredit(last.price) },
]
const smallest = estimate({ invoices: 0, withEwaybill: false, gstins: 0 })

// The worked example: an assumed volume, not usage data.
const example = { invoices: 1500, withEwaybill: true, gstins: 1 }
const worked = estimate(example)
const monthly = (total) => rupees(Math.round(total / 12))
const perInvoice = (total, invoices) => (invoices ? `₹${(total / (12 * invoices)).toFixed(2)}` : '')

// The main jobs from the docs' table of what uses a credit; the docs list every one.
const uses = [
  ['Generate an e‑Invoice', '1'],
  ['Generate an e‑Invoice with its e‑Waybill', '2'],
  ['Generate an e‑Waybill on its own', '2'],
  ['Cancel an e‑Invoice or an e‑Waybill', '1 each'],
  ['Fill in a party from its GSTIN', '1'],
  ['Download GSTR‑2B for a month', '1, or more if it is large'],
  ['Download your invoices from IMS', '6'],
  ['Upload GSTR‑1 and get it ready to file', '5 or more'],
]

const questions = [
  {
    id: 'is-the-app-free',
    q: 'Is the app free?',
    a: 'Yes. India Compliance is free and open source under GPL-3.0. Only requests to the government portals use credits.',
  },
  {
    id: 'why-credits',
    q: 'Why do requests cost money?',
    a: 'Each request reaches the government portal through a GST Suvidha Provider (GSP), who charges for it. Credits pay for those requests and for running the service.',
  },
  {
    id: 'frappe-cloud',
    q: 'Do I need credits on Frappe Cloud?',
    a: 'No. Frappe Cloud includes API access. If your site is logged in to an India Compliance Account, log out of it, or the site uses the credits of that account.',
  },
  {
    id: 'free-trial',
    q: 'How do I start the free trial?',
    a: `In ERPNext, open India Compliance Account, enter your email and GSTIN, and click Start Free Trial. Then verify your email. You get ${credits(PRICES.trial.credits)} credits for ${PRICES.trial.months} months.`,
  },
  {
    id: 'more-sites',
    q: 'Can one account serve more than one site?',
    a: 'Yes. Open India Compliance Account on the other site and log in with the same email. The sites then share the credits.',
  },
  {
    id: 'validity',
    q: 'How long do credits last?',
    a: `${PRICES.validMonths} months. If you buy again before they expire, the credits you have left are extended too.`,
  },
  {
    id: 'refund',
    q: 'Can I get a refund?',
    a: `No. Credits are non-refundable. Try the free trial first, or start with the smallest order of ${credits(PRICES.smallestOrder)} credits.`,
  },
  {
    id: 'logs',
    q: 'What do you log?',
    a: 'Only the access logs of API requests, for billing, and failed responses, to improve the service.',
    link: { text: 'Read the privacy policy', href: '/legal/privacy' },
  },
]
</script>

<script client>
import { PRICES, credits, estimate, rupees } from '../shared/prices.mjs'

// The estimate follows the reader's own volume; without JavaScript the worked example above it still reads in full.
const form = document.querySelector('[data-estimate]')
if (form) {
  const out = (name) => form.querySelector(`[data-out="${name}"]`)
  const update = () => {
    const data = new FormData(form)
    // Each input keeps to its own min and max, so a slip of the keyboard never prices crores of credits.
    const whole = (name) => {
      const input = form.elements[name]
      return Math.min(Number(input.max), Math.max(0, Math.floor(Number(data.get(name)) || 0)))
    }
    const result = estimate({ invoices: whole('invoices'), withEwaybill: data.has('ewaybill'), gstins: whole('gstins') })
    out('needed').textContent = credits(result.needed)
    out('buy').textContent = credits(result.buy)
    out('total').textContent = rupees(result.total)
    out('monthly').textContent = rupees(Math.round(result.total / 12))
    out('smallest').hidden = result.buy > PRICES.smallestOrder
  }
  form.addEventListener('input', update)
  form.addEventListener('submit', (event) => event.preventDefault())
  form.hidden = false
  update()
}
</script>

<section class="price-hero wrap" aria-labelledby="price-title">
<h1 id="price-title">The app is free. You pay only for portal&nbsp;requests.</h1>
<p class="lede">India Compliance is free and open source. When it sends a request to a government portal, such as for an e‑Invoice or a GSTR‑2B download, the request uses one credit. Signing in is free.</p>
<p class="price-cloud">On <a :href="LINKS.frappeCloud">Frappe Cloud</a>, API access is included, so you need no account and no credits. Frappe Cloud charges for hosting on its own plans.</p>
<ul class="facts" role="list">
<li>{{ perCredit(PRICES.steps[0].price) }} a credit, less as you buy more</li>
<li>{{ credits(PRICES.trial.credits) }} credits free to try</li>
<li><a :href="`${GITHUB}/blob/develop/license.txt`">The app is free under GPL-3.0</a></li>
</ul>
</section>

<section id="cost" class="price-cost wrap" aria-labelledby="cost-title">
<div class="section-head">
<h2 id="cost-title">What a credit costs</h2>
<p>The price falls as you buy more. Each price applies only to the credits inside its step, and GST at {{ PRICES.gstPercent }}% is added to the total.</p>
</div>
<div class="price-grid">
<table class="price-table">
<thead><tr><th scope="col">Credits</th><th scope="col">Price of 1 credit</th></tr></thead>
<tbody>
<tr v-for="row in stepRows" :key="row.name"><td>{{ row.name }}</td><td>{{ row.price }}</td></tr>
</tbody>
</table>
<ul class="price-facts" role="list">
<li><strong>Free trial:</strong> {{ credits(PRICES.trial.credits) }} credits for {{ PRICES.trial.months }} months.</li>
<li><strong>Smallest order:</strong> {{ credits(PRICES.smallestOrder) }} credits, {{ rupees(smallest.total) }} with GST, then in multiples of {{ credits(PRICES.orderMultiple) }}.</li>
<li><strong>Valid for {{ PRICES.validMonths }} months,</strong> extended when you buy again.</li>
</ul>
</div>
</section>

<section id="estimate" class="price-estimate wrap" aria-labelledby="estimate-title">
<div class="section-head">
<h2 id="estimate-title">Estimate your year</h2>
<p>Credits last {{ PRICES.validMonths }} months, so most buy a year at once. Count your e‑Invoices, their e‑Waybills and your returns. Here is a worked example, for an assumed {{ credits(example.invoices) }} e‑Invoices a month.</p>
</div>
<div class="estimate-grid">
<ol class="estimate-steps" role="list">
<li><span>{{ credits(example.invoices) }} e‑Invoices a month, each with an e‑Waybill, at {{ USES.eInvoiceWithEwaybill }} credits each</span><strong>{{ credits(12 * example.invoices * USES.eInvoiceWithEwaybill) }} a year</strong></li>
<li><span>Returns for 1 GSTIN, about {{ USES.returnsPerGstin }} credits a month: GSTR‑2B (1), IMS (6), comparing GSTR‑1 (up to 12) and uploading it (5 or more)</span><strong>{{ credits(12 * USES.returnsPerGstin) }} a year</strong></li>
<li><span>Rounded up to a multiple of {{ credits(PRICES.orderMultiple) }}</span><strong>{{ credits(worked.buy) }} credits</strong></li>
<li class="estimate-total"><span>Price with GST</span><strong>{{ rupees(worked.total) }} a year</strong></li>
<li class="estimate-note">About {{ monthly(worked.total) }} a month, or {{ perInvoice(worked.total, example.invoices) }} for each e‑Invoice with its e‑Waybill and the returns.</li>
</ol>
<form class="estimate-form" data-estimate hidden aria-labelledby="calc-title">
<h3 id="calc-title">Try your own numbers</h3>
<label><span>e‑Invoices a month</span><input name="invoices" type="number" min="0" max="1000000" step="1" inputmode="numeric" :value="example.invoices"></label>
<label class="check"><input name="ewaybill" type="checkbox" checked><span>Each has an e‑Waybill</span></label>
<label><span>GSTINs that file returns</span><input name="gstins" type="number" min="0" max="1000" step="1" inputmode="numeric" :value="example.gstins"></label>
<p class="estimate-result" aria-live="polite">About <strong data-out="needed">{{ credits(worked.needed) }}</strong> credits a year. Buy <strong data-out="buy">{{ credits(worked.buy) }}</strong> credits for <strong data-out="total">{{ rupees(worked.total) }}</strong> with GST, about <span data-out="monthly">{{ monthly(worked.total) }}</span> a month.<span data-out="smallest" hidden> That is the smallest order.</span></p>
<p class="estimate-note">The free trial adds {{ credits(PRICES.trial.credits) }} credits for {{ PRICES.trial.months }} months, before you buy.</p>
</form>
</div>
</section>

<section id="uses" class="price-uses wrap" aria-labelledby="uses-title">
<div class="section-head">
<h2 id="uses-title">What uses a credit</h2>
<p>Each request to a government portal uses one credit; some jobs need more than one request.</p>
</div>
<div class="uses-grid">
<table class="price-table">
<thead><tr><th scope="col">What you do</th><th scope="col">Credits</th></tr></thead>
<tbody>
<tr v-for="[job, used] in uses" :key="job"><td>{{ job }}</td><td>{{ used }}</td></tr>
</tbody>
</table>
<div class="uses-fewer">
<h3>Use fewer credits</h3>
<p>Three settings use credits on their own. Turn off the ones you do not need:</p>
<ul>
<li>Fetch e‑Waybill details only when you print, and each e‑Waybill uses one credit less.</li>
<li>Check party GSTINs less often.</li>
<li>Turn off automatic reconciliation.</li>
</ul>
<p><a class="link-arrow" :href="`${DOCS}/docs/getting-started/india_compliance_account#credits`">See every job and how to save credits</a></p>
</div>
</div>
</section>

<section id="buy" class="price-buy wrap" aria-labelledby="buy-title">
<h2 id="buy-title">How to buy</h2>
<div class="cost-body">
<p>You buy credits inside ERPNext, on the India Compliance Account page: enter the number of credits, check the billing details, and pay by card, net banking, UPI or a payment app. The invoice comes to your email.</p>
<p><a class="link-arrow" :href="`${DOCS}/docs/getting-started/india_compliance_account#buy-credits`">See the steps in the docs</a></p>
</div>
</section>

<section id="questions" class="price-questions wrap" aria-labelledby="questions-title">
<h2 id="questions-title">Questions</h2>
<div class="faq">
<details v-for="item in questions" :id="item.id" :key="item.id">
<summary>{{ item.q }}</summary>
<p>{{ item.a }} <a v-if="item.link" :href="item.link.href">{{ item.link.text }}</a></p>
</details>
</div>
</section>

<section class="closing wrap" aria-labelledby="closing-title">
<h2 id="closing-title">Install the app on Frappe Cloud or your own server.</h2>
<p class="actions">
<a class="button" :href="LINKS.frappeCloud">Start on Frappe Cloud</a>
<a class="link-arrow" href="/#start">Install on your own server</a>
</p>
</section>
