<!-- <script setup>
import { computed } from 'vue'
import ConcertSection from '~/components/sections/ConcertSection.vue'
import PreviousWinterSection from '~/components/sections/PreviousWinterSection.vue'
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const heroData = computed(() => localeData.value.pages.index.hero)
const aboutEventData = computed(() => localeData.value.pages.index.aboutEvent)
const masterClassesData = computed(() => localeData.value.pages.index.masterClasses)
const massTrainingData = computed(() => localeData.value.pages.index.massTraining)
const concertData = computed(() => localeData.value.pages.index.concert)
const previousWinterData = computed(() => localeData.value.pages.index.previousWinter)
const scheduleData = computed(() => localeData.value.pages.index.schedule)
const mapData = computed(() => localeData.value.pages.index.map)
const organizersData = computed(() => localeData.value.pages.index.organizers)
const faqData = computed(() => localeData.value.pages.index.faq)

useHead({
  title: computed(() => heroData.value.title),
})
</script>
<template>
  <main>
    <HeroSection v-bind="heroData" />
    <AboutSection v-bind="aboutEventData" />
    <MapSection v-bind="mapData" />
    <ScheduleSection v-bind="scheduleData" />
    <MasterClassesSection v-bind="masterClassesData" />
    <MassTrainingSection v-bind="massTrainingData" />
    <ConcertSection v-bind="concertData" />
    <PreviousWinterSection v-bind="previousWinterData" :ui="localeData.common.ui" />
    <OrganizersSection v-bind="organizersData" />
    <FaqSection v-bind="faqData" />
  </main>
</template> -->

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
