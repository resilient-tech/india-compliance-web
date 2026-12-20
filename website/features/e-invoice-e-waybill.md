---
layout: home
title: e-Invoice and e-Waybill in ERPNext
cardTitle: Submit the invoice. The IRN and e-Waybill come back to it.
description: India Compliance gets the IRN, the QR code and the e-Waybill for an ERPNext invoice when you submit it, and lets you cancel, update or extend them from the same screen.
---

<script setup>
import EInvoiceOnSubmit from '../../shared/moments/EInvoiceOnSubmit.vue'
import CapabilityPage from '../.vitepress/theme/CapabilityPage.vue'
import { PRICES, perCredit } from '../../shared/prices.mjs'

const D = 'https://docs.indiacompliance.app/docs'
const groups = [
  {
    title: 'Cancel and change from the invoice',
    text: 'Cancel an e‑Invoice within 24 hours, update the vehicle or the transporter, or extend an e‑Waybill, without leaving ERPNext.',
    href: `${D}/ewaybill-and-einvoice/generating_e_waybill`,
    link: 'Update an e‑Waybill',
  },
  {
    title: 'An e‑Waybill for every move',
    text: 'From a purchase invoice, a delivery note, a purchase receipt or a stock entry for job work, one at a time or in bulk.',
    href: `${D}/ewaybill-and-einvoice/generating_e_waybill`,
    link: 'Generate an e‑Waybill',
  },
  {
    title: 'Printed with the invoice',
    text: 'The IRN and QR code print on the invoice, and the e‑Waybill PDF attaches to it.',
    href: `${D}/ewaybill-and-einvoice/generating_e_invoice`,
    link: 'Generate an e‑Invoice',
  },
  {
    title: 'Tested before it goes live',
    text: 'Turn on e‑Invoicing in GST Settings, add your API user, and try every step on the sandbox first.',
    href: `${D}/ewaybill-and-einvoice/gst_settings`,
    link: 'e‑Invoice and e‑Waybill setup',
  },
]
const law = [
  {
    text: 'If e‑Invoicing applies to you, each sale to a customer with a GSTIN, and each export, needs an e‑Invoice.',
    source: 'Steps for e-Invoicing, GST Portal, 17 Aug 2023',
    href: 'https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf',
  },
]
</script>

<script client>
import { startMoments } from '../../shared/components/moment/player.js'

startMoments()
</script>

<CapabilityPage
  area="e‑Invoice and e‑Waybill"
  title="Submit the invoice. The IRN and e‑Waybill come back to it."
  lede="India Compliance sends the invoice to the e‑Invoice portal when you submit it, and brings back the IRN and, for goods by road, the e‑Waybill. The QR code prints on the invoice. Nobody copies an invoice into a portal."
  :groups="groups"
:credits="`An e‑Invoice uses 1 credit, and 2 with its e‑Waybill; a credit costs ${perCredit(PRICES.steps[0].price)} plus GST, and less as you buy more. On Frappe Cloud, API access is included.`"
  :law="law"
  checked="20 Dec 2026"
  :docs="{ text: 'Read the e‑Invoice docs', href: `${D}/ewaybill-and-einvoice/generating_e_invoice` }"
>
<EInvoiceOnSubmit id="e-invoice-page" />
</CapabilityPage>
