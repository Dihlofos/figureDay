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
        <div aria-hidden="true">
          <Image
            class="mass-training__decor mass-training__decor--left"
            src="/images/concert/pattern-left.svg"
            :width="891"
            :height="855"
          />
          <Image
            class="mass-training__decor mass-training__decor--right"
            src="/images/concert/pattern-right.svg"
            :width="891"
            :height="855"
          />
        </div>

        <div class="mass-training__content">
          <Title id="mass-training-title" class="mass-training__title" white>{{ props.title }}</Title>

          <header class="mass-training__header">
            <div class="mass-training__intro">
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
                <p v-if="athlete.description" class="mass-training__achievement">{{ athlete.description }}</p>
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
  background-color: $red-500;
  color: $white;

  &__layout {
    position: relative;
  }

  &__decor {
    position: absolute;
    z-index: 0;
    max-width: none;
    height: auto;
    pointer-events: none;
    user-select: none;

    &--left {
      top: 36.3rem;
      right: calc(50% + 68.1rem);
      width: 93.8rem;

      @media (max-width: $tablet) {
        right: calc(50% + 16rem);
        width: 60rem;
      }

      @media (max-width: $mobile) {
        right: calc(50% + 8rem);
        width: 45rem;
      }
    }

    &--right {
      top: -15.7rem;
      left: calc(50% + 42.8rem);
      width: 103.5rem;

      @media (max-width: $tablet) {
        left: calc(50% + 20rem);
        width: 60rem;
      }

      @media (max-width: $mobile) {
        left: calc(50% + 8rem);
        width: 45rem;
      }
    }
  }

  &__content {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 4rem;
    padding: 9.6rem 0 9.1rem;

    @media (max-width: $tablet) {
      padding: 7rem 0 8rem;
    }

    @media (max-width: $mobile) {
      gap: 3.2rem;
      padding: 5.6rem 0 6.4rem;
    }
  }

  &__title.title {
    max-width: 79.2rem;
    margin-bottom: 3.6rem;

    @media (max-width: $tablet) {
      margin-bottom: 0;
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
    margin: 0;
    color: #FFF4DE;
    font-family: $jost;
    font-size: 3.6rem;
    font-weight: 700;
    line-height: 1;

    @media (max-width: $mobile) {
      font-size: 2.4rem;
    }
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
    background-color: $white;
    color: $blue-700;
    font: 700 1.6rem/1.1 $finlandica-text;
    text-decoration: none;
    text-transform: uppercase;

    &:focus-visible {
      outline: 0.2rem solid $white;
      outline-offset: 0.3rem;
    }

    &:disabled {
      cursor: not-allowed;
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
