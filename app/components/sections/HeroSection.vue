<script setup>
import HeroBackdrop from '~/components/shared/HeroBackdrop.vue'
import Logos from '~/components/shared/Logos.vue'

const props = defineProps({
  title: { type: String, required: true },
  date: { type: String, required: true },
  venue: { type: String, required: true },
  admission: { type: String, required: true },
  registrationLinks: { type: Array, required: true },
  logos: { type: Array, required: true },
  portal: { type: Object, required: true },
  ageRating: { type: String, required: true },
})
</script>

<template>
  <section id="hero" class="hero" aria-labelledby="hero-title">
    <HeroBackdrop />

    <Container wide>
      <div class="hero__content">
        <div class="hero__mobile-logos">
          <Logos :items="props.logos" compact />
        </div>

        <span class="hero__age-rating">{{ props.ageRating }}</span>
        <h1 id="hero-title" class="hero__title">{{ props.title }}</h1>

        <ul class="hero__details">
          <li>{{ props.date }}</li>
          <li>{{ props.venue }}</li>
          <li>{{ props.admission }}</li>
        </ul>

        <div class="hero__actions">
          <a
            v-for="action in props.registrationLinks"
            :key="action.href"
            v-anchor
            class="hero__action"
            :href="action.href"
          >
            {{ action.label }}
          </a>
        </div>

        <div class="hero__partners">
          <Logos class="hero__desktop-logos" :items="props.logos" />
          <a class="hero__portal" :href="props.portal.href" target="_blank" rel="noopener">
            {{ props.portal.label }}
          </a>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: $blue-700;
  color: $white;
}

.hero__content {
  position: relative;
  z-index: 2;
  min-height: 66.2rem;
  padding: 14.3rem 0 15rem;

  @media (max-width: $tablet) {
    min-height: auto;
    padding: 9.6rem 0 12rem;
  }

  @media (max-width: $mobile) {
    padding: 7.6rem 0 12rem;
  }
}

.hero__age-rating {
  position: absolute;
  top: 14.3rem;
  right: 0;
  font-size: 2.4rem;
  font-weight: 600;
  line-height: 1.1;

  @media (max-width: $tablet) {
    top: 6.4rem;
    font-size: 1.8rem;
  }

  @media (max-width: $mobile) {
    position: static;
  }
}

.hero__mobile-logos {
  display: none;

  @media (max-width: $tablet) {
    position: absolute;
    top: 1.2rem;
    right: 4.6rem;
    left: 0;
    display: flex;
    align-items: center;
    min-height: 3rem;
  }
}

.hero__partners > .hero__desktop-logos {
  @media (max-width: $tablet) {
    display: none;
  }
}

.hero__title {
  max-width: min(110.8rem, calc(100% - 5rem));
  margin: 0;
  font-family: $jost;
  font-size: 8rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.124rem;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    max-width: 100%;
    font-size: clamp(3.2rem, 6vw, 5.6rem);
  }
}

.hero__details {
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
    row-gap: 1rem;
    font-size: 1.6rem;
  }

  @media (max-width: $mobile) {
    align-items: flex-start;
    flex-direction: column;
  }
}

.hero__details > li + li {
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

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-top: 3.6rem;

  @media (max-width: $mobile) {
    margin-top: 2.8rem;
  }
}

.hero__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1.6rem 2.8rem;
  border: 0;
  border-radius: 10rem;
  background-color: $white;
  color: $red-500;
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.125;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;

  &:hover {
    background-color: $blue-50;
  }

  &:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.3rem;
  }

  @media (max-width: $mobile) {
    width: 100%;
    padding-inline: 1.6rem;
    font-size: 1.4rem;
  }
}

.hero__partners {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  width: min(79.5rem, 100%);
  margin-top: 3.4rem;

  @media (max-width: $tablet) {
    justify-content: flex-start;
  }

  @media (max-width: $mobile) {
    margin-top: 2.8rem;
  }
}

.hero__portal {
  display: inline-flex;
  padding: 1.2rem 2rem;
  border: 0.1rem solid $white;
  border-radius: 4rem;
  background-color: $blue-700;
  color: $white;
  font-size: 1.6rem;
  font-weight: 500;
  line-height: 1.125;
  text-decoration: none;
  white-space: nowrap;

  &:hover,
  &:focus-visible {
    background-color: $white;
    color: $blue-700;
  }
}
</style>
