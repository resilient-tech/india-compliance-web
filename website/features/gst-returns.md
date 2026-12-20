---
layout: home
title: GST returns from ERPNext
cardTitle: GSTR-1 and GSTR-3B from the same books as your invoices.
description: India Compliance builds GSTR-1 and GSTR-3B from the invoices and bills in ERPNext, files GSTR-1 with an EVC OTP, and gives the amounts for each row of GSTR-9.
---

<script setup>
import Gstr1Still from '../../shared/moments/Gstr1Still.vue'
import Gstr3bStill from '../../shared/moments/Gstr3bStill.vue'
import CapabilityPage from '../.vitepress/theme/CapabilityPage.vue'
import { PRICES, USES, rupees } from '../../shared/prices.mjs'

// A month of returns for one GSTIN at the first price step.
const returnsMonth = rupees(USES.returnsPerGstin * PRICES.steps[0].price)

const D = 'https://docs.indiacompliance.app/docs'
// The returns shown are last month's, as of the build; each deploy moves them on.
const built = new Date()
const last = new Date(Date.UTC(built.getUTCFullYear(), built.getUTCMonth() - 1, 1))
const month = last.toLocaleDateString('en-IN', { month: 'long', timeZone: 'UTC' })
const year = last.getUTCFullYear()

const groups = [
  {
    title: 'GSTR‑1, checked and filed',
    text: 'Generate it from your books, compare it with your GST accounts and with the GST Portal, then upload it and file it with an EVC OTP.',
    href: `${D}/gst-reports/gstr1`,
    link: 'File GSTR‑1',
  },
  {
    title: 'GSTR‑3B, ready to compare',
    text: 'Each table fills from your sales, purchases and reverse charge. Check it against the GST Portal, then file it there.',
    href: `${D}/gst-reports/gstr3b`,
    link: 'Prepare GSTR‑3B',
  },
  {
    title: 'GSTR‑9 from the year’s reports',
    text: 'India Compliance does not generate GSTR‑9, but its reports hold the amount for each row, and the docs say which report fills which row.',
    href: `${D}/gst-reports/gstr9`,
    link: 'Fill GSTR‑9',
  },
  {
    title: 'Files for your CA',
    text: 'GSTR‑2A and GSTR‑2B in the GST Portal’s own Excel layout, for one month or many, and GST reports for an audit.',
    href: `${D}/gst-reports/gst_return_export`,
    link: 'Export a return to Excel',
  },
]
const law = [
  {
    text: 'A monthly filer files GSTR‑1 by the 11th of the next month, and a quarterly filer by the 13th of the month after the quarter.',
    source: 'Form GSTR-1 FAQs, GST Portal',
    href: 'https://tutorial.gst.gov.in/userguide/returns/GSTR_1.htm',
  },
  {
    text: 'A monthly filer files GSTR‑3B by the 20th of the next month.',
    source: 'Form GSTR-3B FAQs, GST Portal',
    href: 'https://tutorial.gst.gov.in/userguide/returns/GSTR3B.htm',
  },
  {
    text: 'GSTR‑9 for FY 2025‑26 is due by 31 December 2026. Up to ₹2 crore of turnover for the year, across all your GSTINs, you do not need to file it.',
    source: 'Notification 15/2025-Central Tax, CBIC',
    href: 'https://taxinformation.cbic.gov.in/view-pdf/1010465/ENG/Notifications',
  },
]
</script>

<CapabilityPage
  area="GST returns"
  title="Returns from the same books as your invoices"
  lede="GSTR‑1 and GSTR‑3B come from the invoices and bills you posted in ERPNext, so nobody rekeys figures or fixes differences in a spreadsheet before the due date."
  :groups="groups"
:credits="`Comparing GSTR‑1 with the GST Portal and uploading it use credits: with reconciliation, about ${USES.returnsPerGstin} a month for each GSTIN, or about ${returnsMonth} plus GST. On Frappe Cloud, API access is included.`"
  :law="law"
  checked="20 Dec 2026"
  :gaps="['GSTR‑6, the return of an input service distributor, is not filed from ERPNext yet.', 'GSTR‑3B is prepared in ERPNext and filed on the GST Portal.']"
  :docs="{ text: 'Read the returns docs', href: `${D}/gst-reports/gstr1` }"
>
<div class="cap-pair">
<Gstr1Still id="gstr1-page" :month="month" :year="year" />
<Gstr3bStill id="gstr3b-page" :month="month" :year="year" />
</div>
</CapabilityPage>
