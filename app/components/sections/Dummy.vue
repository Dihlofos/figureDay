<script setup>
import HeroBackdrop from '~/components/shared/HeroBackdrop.vue'
import Logos from '~/components/shared/Logos.vue'

const props = defineProps({
  title: { type: String, required: true },
  date: { type: String, required: true },
  venue: { type: String, required: true },
  admission: { type: String, required: true },
  logos: { type: Array, required: true },
  description: { type: String, required: true },
  portal: { type: Object, required: true },
})
</script>

<template>
  <div class="dummy">
    <HeroBackdrop bottom-aligned />

    <div class="dummy__foreground">
      <Container wide>
        <Logos class="dummy__logos" :items="props.logos" />

        <h1 class="dummy__title">{{ props.title }}</h1>

        <ul class="dummy__event">
          <li>{{ props.date }}</li>
          <li>{{ props.venue }}</li>
          <li>{{ props.admission }}</li>
        </ul>

        <div class="dummy__details">
          <p class="dummy__description">{{ props.description }}</p>
          <p class="dummy__portal">
            {{ props.portal.lead }}
            <a :href="props.portal.href" target="_blank" rel="noopener noreferrer">
              {{ props.portal.linkText }}
            </a>
          </p>
        </div>
      </Container>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dummy {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 100vh;
  min-height: 100dvh;
  padding-block: 4rem;
  overflow: hidden;
  background-color: $blue-700;
  color: $white;

  @media (max-height: $dummy-reference-height) {
    padding-block-start: 4.6rem;
  }
}

.dummy__foreground {
  position: relative;
  z-index: 2;
}

.dummy__logos {
  --logos-image-height: 4.4rem;

  @media (max-width: $mobile) {
    --logos-image-height: 2.8rem;
  }
}

.dummy__title {
  max-width: 109.8rem;
  margin: 3.6rem 0 0;
  font-family: $jost;
  font-size: 8rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.124rem;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    font-size: clamp(3.2rem, 6vw, 5.6rem);
  }
}

.dummy__event {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem 2.7rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.1;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    font-size: 1.6rem;
  }

  @media (max-width: $mobile) {
    align-items: flex-start;
    flex-direction: column;
  }
}

.dummy__event > li + li {
  display: flex;
  align-items: center;
  gap: 2.7rem;

  &::before {
    content: '';
    width: 0.2rem;
    height: 1em;
    background-color: currentColor;

    @media (max-width: $mobile) {
      display: none;
    }
  }
}

.dummy__details {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 48.4rem;
  margin-top: 5.4rem;
  font-size: 1.6rem;
  font-weight: 500;
  line-height: 1.2;

  @media (max-width: $tablet) {
    margin-top: 3.6rem;
  }
}

.dummy__description {
  margin: 0;
}

.dummy__portal {
  margin: 0;
  padding: 2rem 2.4rem;
  border-radius: 1.2rem;
  background-color: $blue-100;
  color: $blue-900;
}

.dummy__portal a {
  color: $blue-700;
}
</style>
