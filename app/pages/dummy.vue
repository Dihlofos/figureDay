<script setup>
import { computed } from 'vue'
import { useLocaleData } from '~/composables/useLocale'

definePageMeta({ layout: 'dummy' })

const localeData = useLocaleData()
const pageData = computed(() => localeData.value.pages.index)
const dummyData = computed(() => {
  const { title, date, venue, admission, logos } = pageData.value.hero
  return { title, date, venue, admission, logos, ...pageData.value.dummy }
})
</script>

<template>
  <Dummy v-bind="dummyData" />
</template>
