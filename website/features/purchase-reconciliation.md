---
layout: home
title: Purchase reconciliation and IMS in ERPNext
cardTitle: Match every bill with GSTR-2B, and act on IMS in time.
description: India Compliance matches your ERPNext purchase bills with GSTR-2B, lists what each supplier left out, and uploads your IMS actions before you file GSTR-3B.
---

<script setup>
import Gstr2bStill from '../../shared/moments/Gstr2bStill.vue'
import CapabilityPage from '../.vitepress/theme/CapabilityPage.vue'
import { PRICES, perCredit } from '../../shared/prices.mjs'

const D = 'https://docs.indiacompliance.app/docs'
// Last month's GSTR-2B, as of the build; each deploy moves it on.
const built = new Date()
const last = new Date(Date.UTC(built.getUTCFullYear(), built.getUTCMonth() - 1, 1))

const groups = [
  {
    title: 'Every bill matched',
    text: 'See which bills match GSTR‑2B and which differ, then accept, correct or hold each one.',
    href: `${D}/purchase-reconciliation/reconciling_purchase`,
    link: 'Reconcile with GSTR‑2B',
  },
  {
    title: 'Suppliers told what is missing',
    text: 'List the bills a supplier has not reported, and write to the supplier from the same screen.',
    href: `${D}/purchase-reconciliation/reconciling_purchase#ask-the-supplier-to-report-a-bill`,
    link: 'Ask a supplier to report a bill',
  },
  {
    title: 'IMS done before the 14th',
    text: 'Download what your suppliers reported in IMS, compare it with your books, and upload your accept, reject or pending action.',
    href: `${D}/gst-reports/gst_ims`,
    link: 'Act on IMS',
  },
  {
    title: 'Reconciled on fixed days',
    text: 'On the days you pick, India Compliance downloads the months of GSTR‑2A and GSTR‑2B that you do not have yet.',
    href: `${D}/purchase-reconciliation/reconciling_purchase#reconcile-automatically-on-fixed-days`,
    link: 'Auto Reconciliation',
  },
]
const law = [
  {
    text: 'You can claim ITC on a bill only after the supplier reports it and it shows in your GSTR‑2B, which comes on the 14th of the next month.',
    source: 'GSTR-2B FAQs, GST Portal, and Circular 193/05/2023-GST',
    href: 'https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm',
  },
  {
    text: 'If you take no action on a document in IMS, the GST Portal accepts it when it prepares GSTR‑2B.',
    source: 'Invoice Management System FAQs, GST Portal',
    href: 'https://tutorial.gst.gov.in/userguide/returns/FAQ_IMS_Dashboard.htm',
  },
]
</script>

<CapabilityPage
  area="Purchase reconciliation and IMS"
  title="Claim the ITC your suppliers reported, and chase the rest"
  lede="India Compliance matches your purchase bills with GSTR‑2B, shows what each supplier left out, and lets you act on IMS before you file GSTR‑3B."
  :groups="groups"
:credits="`Downloading GSTR‑2B uses 1 credit a month, or more if it is large, and downloading from IMS uses 6, at ${perCredit(PRICES.steps[0].price)} a credit plus GST. On Frappe Cloud, API access is included.`"
  :law="law"
  checked="20 Dec 2026"
  :docs="{ text: 'Read the reconciliation docs', href: `${D}/purchase-reconciliation/reconciling_purchase` }"
>
<Gstr2bStill id="gstr2b-page" :month="last.getUTCMonth() + 1" :year="last.getUTCFullYear()" />
</CapabilityPage>
