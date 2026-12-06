<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  cards: { type: Array, required: true },
})
</script>

<template>
  <section id="about-event" class="about" aria-labelledby="about-event-title">
    <Container wide class="about__container">
      <div class="about__layout">
        <div aria-hidden="true">
          <Image
            class="about__snow"
            src="/images/about/snow.png"
            :width="2000"
            :height="1333"
          />
          <Image
            class="about__decor about__decor--desktop"
            src="/images/about/decor.png"
            :width="994"
            :height="923"
          />
          <Image
            class="about__decor about__decor--mobile"
            src="/images/about/decor-mobile.svg"
            :width="994"
            :height="923"
          />
        </div>

        <div class="about__content">
          <Title id="about-event-title" class="about__heading">{{ props.title }}</Title>

          <div class="about__cards">
            <article v-for="card in props.cards" :key="card.title" class="about__card">
              <h3 class="about__card-title">{{ card.title }}</h3>
              <p class="about__card-text">{{ card.text }}</p>
            </article>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.about {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: radial-gradient(ellipse 52% 50% at center, $white 35%, $blue-50 100%);

  &__container.container {
    @media (max-width: $tablet) {
      padding-inline: 0;
    }
  }

  &__layout {
    position: relative;
  }

  &__snow,
  &__decor {
    position: absolute;
    height: auto;
    max-width: none;
    pointer-events: none;
    user-select: none;
  }

  &__snow {
    z-index: 0;
    top: -14.6rem;
    left: calc(50% - 37.8rem);
    width: 125.5rem;
    transform: scaleX(-1);
    mix-blend-mode: screen;

    @media (max-width: $tablet) {
      left: calc(50% - 28rem);
      width: 92rem;
    }
  }

  &__decor {
    z-index: 1;
    top: 7.6rem;
    left: calc(50% + 1.3rem);
    width: 99.4rem;

    @media (max-width: $tablet) {
      top: 2rem;
      left: calc(50% - 8rem);
      width: 62rem;
    }

    @media (max-width: $mobile) {
      width: 48rem;
    }
  }

  &__decor--desktop {
    @media (max-width: $mobile) {
      display: none;
    }
  }

  &__decor--mobile {
    display: none;

    @media (max-width: $mobile) {
      display: block;
    }
  }

  &__content {
    position: relative;
    z-index: 2;
    display: flex;
    width: min(49%, 58.8rem);
    flex-direction: column;
    gap: 3.4rem;
    padding: 9.6rem 0 10rem;

    @media (max-width: $tablet) {
      width: 100%;
      gap: 2.8rem;
      padding: 7rem 0 8rem;
    }

    @media (max-width: $mobile) {
      padding: 5.6rem 0 4.4rem;
      gap: 5rem;
    }
  }

  &__heading {
    @media (max-width: $tablet) {
      padding-inline: 2.4rem;
    }

    @media (max-width: $mobile) {
      padding-inline: 2rem;
    }
  }

  &__cards {
    display: grid;
    gap: 1.2rem;

    @media (max-width: $tablet) {
      display: flex;
      padding-inline-end: 2.4rem;
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scrollbar-width: none;
    }

    @media (max-width: $mobile) {
      padding-inline-end: 2rem;
    }
  }

  &__cards::-webkit-scrollbar {
    @media (max-width: $tablet) {
      display: none;
    }
  }

  &__card {
    display: flex;
    min-width: 0;
    min-height: 11.5rem;
    flex-direction: column;
    gap: 1.2rem;
    padding: 2.4rem 2rem;
    border-radius: 1.6rem;
    background-color: $blue-700;
    color: $white;

    @media (max-width: $tablet) {
      flex: 0 0 min(32rem, 78vw);
    }
  }

  &__card:first-child {
    @media (max-width: $tablet) {
      margin-inline-start: 2.4rem;
    }

    @media (max-width: $mobile) {
      margin-inline-start: 2rem;
    }
  }

  &__card-title {
    margin: 0;
    font-family: $jost;
    font-size: 2.4rem;
    font-weight: 700;
    letter-spacing: 0.072rem;
    line-height: 1;
    text-transform: uppercase;
  }

  &__card-text {
    margin: 0;
    padding-top: 1.2rem;
    border-top: 0.1rem solid $blue-100;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-weight: 500;
    line-height: 1.1;
  }
}
</style>
