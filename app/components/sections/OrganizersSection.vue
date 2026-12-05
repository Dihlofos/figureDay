<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  logos: { type: Array, required: true },
})
</script>

<template>
  <section id="organizers" class="organizers" aria-labelledby="organizers-title">
    <Container wide>
      <div class="organizers__layout">
        <Image
          class="organizers__decor"
          src="/images/org-decor.svg"
          :width="1863"
          :height="1863"
          aria-hidden="true"
        />

        <div class="organizers__content">
          <Title id="organizers-title" class="organizers__title" compact>{{ props.title }}</Title>

          <ul class="organizers__list" aria-label="Организации-организаторы" role="list">
            <li v-for="logo in props.logos" :key="logo.src" class="organizers__tile">
              <a class="organizers__link" :href="logo.href" target="_blank" rel="noopener noreferrer">
                <Image
                  class="organizers__logo"
                  :src="logo.src"
                  :alt="logo.alt"
                  :width="logo.width"
                  :height="logo.height"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.organizers {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: $blue-50;

  &__layout {
    position: relative;
  }

  &__decor {
    position: absolute;
    z-index: 0;
    top: -16.9rem;
    left: calc(50% + 12.5rem);
    width: 186.3rem;
    height: 186.3rem;
    max-width: none;
    pointer-events: none;
    user-select: none;
  }

  &__content {
    position: relative;
    z-index: 1;
    display: flex;
    width: min(100%, 119.6rem);
    flex-direction: column;
    gap: 4.4rem;
    margin-inline: auto;
    padding: 9.6rem 0 12rem;

    @media (max-width: $tablet) {
      gap: 4rem;
      padding: 9rem 0 11rem;
    }

    @media (max-width: $mobile) {
      padding: 7rem 0 9rem;
    }
  }

  &__title.title {
    line-height: 0.87;
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
    @media (max-width: $tablet) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.6rem;
    }
    @media (max-width: $mobile) {
      gap: 1.2rem;
    }
  }
  &__tile {
    display: flex;
    min-width: 0;
    height: 16rem;
    align-items: center;
    justify-content: center;
    padding: 2.4rem 3.6rem;
    border-radius: 5rem;
    background-color: $white;
    @media (max-width: $tablet) {
      height: 11rem;
      padding: 1.2rem;
      border-radius: 3.2rem;
    }
    @media (max-width: $mobile) {
      height: 9rem;
      padding: 1rem;
      border-radius: 2.4rem;
    }
  }
  &__logo {
    display: block;
    width: auto;
    max-width: 100%;
    max-height: 6rem;
    object-fit: contain;
    @media (max-width: $tablet) {
      max-height: 4.8rem;
    }
    @media (max-width: $mobile) {
      max-height: 4.2rem;
    }
  }
  &__link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    &:focus-visible {
      outline: 0.2rem solid $blue-700;
      outline-offset: 0.3rem;
    }
  }
}
</style>
