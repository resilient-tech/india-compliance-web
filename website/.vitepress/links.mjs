// Every address the header, the footer and the pages share, so a page that moves changes here once.
export const DOCS = 'https://docs.indiacompliance.app'
export const GITHUB = 'https://github.com/resilient-tech/india-compliance'

export const LINKS = {
  frappeCloud: 'https://frappecloud.com/dashboard/signup?referrer=99df7a8f',
  install: `${DOCS}/docs/getting-started/installation`,
  installOwnServer: `${DOCS}/docs/getting-started/installation#on-your-own-server`,
  gstSetup: `${DOCS}/docs/configuration/gst_setup`,
  credits: `${DOCS}/docs/getting-started/india_compliance_account#credits`,
  partners: 'https://frappe.io/partners',
  blog: `${DOCS}/blog/`,
  whatsNew: `${DOCS}/whats-new`,
  forum: 'https://discuss.frappe.io/',
  email: 'hello@indiacompliance.app',
}

// The capability pages, in the order of a GST month.
export const FEATURES = [
  { text: 'GST on sales and purchases', href: '/features/gst-on-transactions' },
  { text: 'e‑Invoice and e‑Waybill', href: '/features/e-invoice-e-waybill' },
  { text: 'GST returns', href: '/features/gst-returns' },
  { text: 'Reconciliation and IMS', href: '/features/purchase-reconciliation' },
]

// from: the width in px from which a link shows, so the bar keeps one row; the footer carries every link.
export const NAV = [
  { text: 'Features', href: '/#features', from: 960 },
  { text: 'Pricing', href: '/pricing', from: 640 },
  { text: 'Docs', href: `${DOCS}/docs/getting-started/introduction` },
  { text: 'Blog', href: LINKS.blog, from: 960 },
  { text: 'GitHub', href: GITHUB, from: 960 },
]

export const FOOTER = [
  {
    title: 'Product',
    links: [...FEATURES, { text: 'Pricing', href: '/pricing' }],
  },
  {
    title: 'Learn',
    links: [
      { text: 'Docs', href: `${DOCS}/docs/getting-started/introduction` },
      { text: "What's new", href: LINKS.whatsNew },
      { text: 'Blog', href: LINKS.blog },
      { text: 'GitHub', href: GITHUB },
    ],
  },
  {
    title: 'Contact',
    links: [{ text: LINKS.email, href: `mailto:${LINKS.email}` }],
  },
]
