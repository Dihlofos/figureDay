<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  time: { type: String, required: true },
  description: { type: String, required: true },
  registration: { type: Object, required: true },
  athletes: { type: Array, required: true },
})
</script>

<template>
  <section id="mass-training" class="mass-training" aria-labelledby="mass-training-title">
    <Container wide>
      <div class="mass-training__layout">
        <Image
          class="mass-training__decor"
          src="/images/mass-train/decor.svg"
          :width="836"
          :height="836"
          aria-hidden="true"
        />

        <div class="mass-training__content">
          <header class="mass-training__header">
            <div class="mass-training__intro">
              <Title id="mass-training-title">{{ props.title }}</Title>
              <p class="mass-training__time">{{ props.time }}</p>
              <p class="mass-training__description">{{ props.description }}</p>
            </div>

            <a
              v-if="props.registration.href"
              class="mass-training__registration"
              :href="props.registration.href"
            >
              {{ props.registration.label }}
            </a>
            <button v-else class="mass-training__registration" type="button" disabled>
              {{ props.registration.label }}
            </button>
          </header>

          <div class="mass-training__athletes">
            <article v-for="athlete in props.athletes" :key="athlete.name" class="mass-training__athlete">
              <div class="mass-training__portrait">
                <Image
                  v-if="athlete.photo"
                  class="mass-training__photo"
                  :src="athlete.photo"
                  :alt="athlete.name"
                />
              </div>

              <div class="mass-training__athlete-details">
                <h3 class="mass-training__name">{{ athlete.name }}</h3>
                <p class="mass-training__achievement">{{ athlete.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.mass-training {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: $blue-50;
  color: $blue-900;

  &__layout {
    position: relative;
  }

  &__decor {
    position: absolute;
    z-index: 0;
    top: -53.5rem;
    left: calc(50% + 20.8rem);
    width: 83.6rem;
    max-width: none;
    height: auto;
    pointer-events: none;
    user-select: none;

    @media (max-width: $tablet) {
      top: -37rem;
      left: calc(50% + 12rem);
      width: 60rem;
    }

    @media (max-width: $mobile) {
      top: -28rem;
      left: calc(50% + 5rem);
      width: 42rem;
    }
  }

  &__content {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 6rem;
    padding: 9.6rem 0 12rem;

    @media (max-width: $tablet) {
      gap: 4rem;
      padding: 7rem 0 8rem;
    }

    @media (max-width: $mobile) {
      gap: 3.2rem;
      padding: 5.6rem 0 6.4rem;
    }
  }

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2.4rem;

    @media (max-width: $tablet) {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  &__intro {
    display: grid;
    justify-items: start;
    gap: 2.4rem;
    width: min(100%, 79.2rem);
    min-width: 0;

    @media (max-width: $mobile) {
      gap: 1.6rem;
    }
  }

  &__time {
    display: inline-flex;
    min-height: 4.8rem;
    align-items: center;
    margin: 0;
    padding-inline: 2rem;
    border: 0.1rem solid $blue-700;
    border-radius: 5rem;
    color: $blue-700;
    font-size: 1.8rem;
    font-weight: 700;
    line-height: 1.1;
  }

  &__description {
    margin: 0;
    font-size: 2rem;
    font-weight: 500;
    line-height: 1.2;

    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }

  &__registration {
    display: inline-flex;
    min-height: 5rem;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    padding: 1.6rem 3.8rem;
    border: 0;
    border-radius: 5rem;
    background-color: $red-500;
    color: $white;
    font: 700 1.6rem/1.1 $finlandica-text;
    text-decoration: none;
    text-transform: uppercase;

    &:focus-visible {
      outline: 0.2rem solid $blue-700;
      outline-offset: 0.3rem;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.7;
    }
  }

  &__athletes {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.4rem;

    @media (max-width: $tablet) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: $mobile) {
      gap: 2.4rem 1.2rem;
    }
  }

  &__athlete {
    display: grid;
    align-content: start;
    gap: 2rem;

    @media (max-width: $mobile) {
      gap: 1.2rem;
    }
  }

  &__portrait {
    width: 100%;
    aspect-ratio: 282 / 284;
    overflow: hidden;
    border-radius: 1.2rem;
    background-color: $white;
  }

  &__photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__athlete-details {
    display: grid;
    gap: 0.8rem;
  }

  &__name {
    margin: 0;
    color: $blue-700;
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 1.05;

    @media (max-width: $mobile) {
      font-size: 2rem;
    }
  }

  &__achievement {
    margin: 0;
    font-size: 1.8rem;
    font-weight: 500;
    line-height: 1.2;

    @media (max-width: $mobile) {
      font-size: 1.6rem;
    }
  }
}
</style>
