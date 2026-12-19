---
layout: home
title: GST on sales and purchases in ERPNext
cardTitle: The right GST on every invoice and bill, in ERPNext.
description: India Compliance applies CGST and SGST or IGST to every ERPNext invoice and bill from the party and the place of supply, for exports, SEZ, reverse charge, imports and job work too.
---

<script setup>
import GstOnSale from '../../shared/moments/GstOnSale.vue'
import CapabilityPage from '../.vitepress/theme/CapabilityPage.vue'

const D = 'https://docs.indiacompliance.app/docs'
const groups = [
  {
    title: 'Every kind of sale',
    text: 'Exports and sales to SEZ units, under an LUT or with IGST, and nil-rated, exempt and out-of-scope supplies, each in its own section of the return.',
    href: `${D}/configuration/exports_and_sez`,
    link: 'Exports and SEZ',
  },
  {
    title: 'Purchases and input tax',
    text: 'Bills from registered and unregistered suppliers, reverse charge, imports with the Bill of Entry, and input services shared across branches through ISD.',
    href: `${D}/configuration/purchase_transaction`,
    link: 'GST on purchases',
  },
  {
    title: 'Notes, advances and job work',
    text: 'Credit and debit notes against the original invoice, GST on advances, and goods sent to a job worker and back.',
    href: `${D}/configuration/credit_and_debit_notes`,
    link: 'Credit and debit notes',
  },
  {
    title: 'Parties you can trust',
    text: 'Each GSTIN is checked when you add a party, and its name and address can fill in from the GST Portal.',
    href: `${D}/miscellaneous/gstin_verification`,
    link: 'GSTIN checks',
  },
]
</script>

<script client>
import { startMoments } from '../../shared/components/moment/player.js'

startMoments()
</script>

<CapabilityPage
  area="GST on sales and purchases"
  title="The right GST on every invoice and bill"
  lede="Pick the party and the items. India Compliance applies CGST and SGST, or IGST, from the place of supply, so the return starts from invoices that are already right."
  :groups="groups"
  credits="Tax on invoices and bills needs no credits. Filling in a party from its GSTIN uses one."
  :gaps="['Tax collected at source (TCS) is not supported yet.']"
  :docs="{ text: 'Set up GST in the docs', href: `${D}/configuration/gst_setup` }"
>
<GstOnSale />
</CapabilityPage>
