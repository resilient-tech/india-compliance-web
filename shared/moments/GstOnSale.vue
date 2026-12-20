<script setup lang="ts">
import Moment from '../components/moment/Moment.vue'
import ErpField from '../components/moment/ErpField.vue'
import ErpTable from '../components/moment/ErpTable.vue'
import ErpWindow from '../components/moment/ErpWindow.vue'
import type { Action, Column, Step } from '../components/moment/types'

withDefaults(defineProps<{ id?: string; mode?: 'animated' | 'still' }>(), { id: 'gst-on-sale', mode: 'animated' })

// Aarav Textiles in Surat (24) sells ₹3,00,000 of cotton fabric at 5% to Rangoli Apparels in Bengaluru (29): another state, so IGST of ₹15,000.
const steps: Step[] = [
  { text: 'Pick the customer', note: 'Rangoli Apparels is in Karnataka; you sell from Gujarat' },
  { text: 'The place of supply and the tax template fill in', note: 'Another state, so the out‑state template applies' },
  { text: 'IGST lands on the invoice', note: '5% of ₹3,00,000, with no tax table to look up' },
]

// The fields India Compliance fills hold an empty look, then the value, so they fill in place as ERPNext does.
const script: Action[] = [
  { do: 'step', n: 1 },
  { do: 'wait', ms: 700 },
  { do: 'cursor', to: 'customer' },
  { do: 'click', on: 'customer' },
  { do: 'ring', to: 'customer', snap: true },
  { do: 'type', into: 'customer', text: 'Rangoli Apparels Pvt Ltd' },
  { do: 'wait', ms: 500 },
  { do: 'step', n: 2 },
  { do: 'swap', k: 'pos-value' },
  { do: 'ring', to: 'pos' },
  { do: 'wait', ms: 700 },
  { do: 'swap', k: 'template-value' },
  { do: 'ring', to: 'template' },
  { do: 'wait', ms: 900 },
  { do: 'step', n: 3 },
  { do: 'reveal', k: 'taxes-1' },
  { do: 'swap', k: 'total-value' },
  { do: 'ring', to: 'taxes-1' },
  { do: 'wait', ms: 900 },
  { do: 'ring', to: 'total' },
  { do: 'wait', ms: 3200 },
]

// The rate is a wide column: the account and the amount fill a crop under 380px on their own.
const columns: Column[] = [{ label: 'Account Head', link: true, required: true }, { label: 'Tax Rate', wide: true }, 'Amount (INR)']
</script>

<template>
  <Moment :id="id" :mode="mode" :steps="steps" :script="script">
    <ErpWindow doctype="Sales Invoice" title="New Sales Invoice" :status="{ text: 'Not Saved', tone: 'yellow' }">
      <ErpField label="Customer" value="Rangoli Apparels Pvt Ltd" required link k="customer" data-crop />
      <div class="erp-field" data-crop>
        <div class="erp-label">Place of Supply</div>
        <div class="erp-control" data-k="pos">
          <span class="erp-swap erp-value" data-k="pos-value"><span data-value /><span data-value>29-Karnataka</span></span>
        </div>
      </div>
      <div class="erp-field" data-crop>
        <div class="erp-label">Sales Taxes and Charges Template</div>
        <div class="erp-control is-link" data-k="template">
          <span class="erp-swap erp-value" data-k="template-value"><span data-value /><span data-value>Output GST Out-state - ATPL</span></span>
        </div>
      </div>
      <ErpTable label="Sales Taxes and Charges" k="taxes" :columns="columns" :rows="[['Output Tax IGST - ATPL', '5', '₹ 15,000.00']]" data-crop />
      <div class="erp-field" data-crop>
        <div class="erp-label">Grand Total (INR)</div>
        <div class="erp-control is-readonly" data-k="total">
          <span class="erp-swap erp-value" data-k="total-value"><span data-value>₹ 3,00,000.00</span><span data-value>₹ 3,15,000.00</span></span>
        </div>
      </div>
    </ErpWindow>
  </Moment>
</template>
