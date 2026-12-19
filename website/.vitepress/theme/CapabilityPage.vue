<script setup lang="ts">
import { LINKS } from '../links.mjs'

// One area of GST work: the claim, the product doing the work, what else the reader gets, what it costs, the law behind it, and the gaps.
defineProps<{
  area: string
  title: string
  lede: string
  groups: { title: string; text: string; href: string; link: string }[]
  credits?: string
  law?: { text: string; source: string; href: string }[]
  // The day the law above was last checked against its sources, as 20 Dec 2026.
  checked?: string
  gaps?: string[]
  docs: { text: string; href: string }
}>()
</script>

<template>
  <section class="cap-hero wrap" aria-labelledby="cap-title">
    <p class="eyebrow">{{ area }}</p>
    <h1 id="cap-title">{{ title }}</h1>
    <p class="lede">{{ lede }}</p>
    <p class="cap-what">India Compliance is a free, open-source app that adds Indian GST to ERPNext.</p>
    <p class="actions">
      <a class="button" :href="LINKS.frappeCloud">Start on Frappe Cloud</a>
      <a class="link-arrow" href="/#start">Install on your own server</a>
    </p>
  </section>

  <section class="cap-moment wrap" aria-label="In ERPNext">
    <slot />
  </section>

  <section class="cap-groups wrap" aria-labelledby="cap-groups-title">
    <h2 id="cap-groups-title">What else you get</h2>
    <ul class="job-list" role="list">
      <li v-for="group in groups" :key="group.title">
        <h3>{{ group.title }}</h3>
        <p>{{ group.text }}</p>
        <a class="link-arrow" :href="group.href">{{ group.link }}</a>
      </li>
    </ul>
  </section>

  <section v-if="credits || law?.length || gaps?.length" class="cap-notes wrap" aria-label="Cost, law and limits">
    <div v-if="credits" class="cap-note">
      <h2>What it costs</h2>
      <p>{{ credits }} <a href="/pricing">See pricing</a></p>
    </div>
    <div v-if="law?.length" class="cap-note">
      <h2>The rules it follows</h2>
      <p v-for="rule in law" :key="rule.text">{{ rule.text }}<small>Source: <a :href="rule.href">{{ rule.source }}</a></small></p>
      <p v-if="checked" class="cap-checked">Checked on {{ checked }}.</p>
    </div>
    <div v-if="gaps?.length" class="cap-note">
      <h2>Not covered yet</h2>
      <p v-for="gap in gaps" :key="gap">{{ gap }}</p>
    </div>
  </section>

  <section class="closing wrap" aria-labelledby="cap-closing-title">
    <h2 id="cap-closing-title">Try it on your own invoices.</h2>
    <p class="actions">
      <a class="button" :href="LINKS.frappeCloud">Start on Frappe Cloud</a>
      <a class="link-arrow" :href="docs.href">{{ docs.text }}</a>
    </p>
  </section>
</template>
