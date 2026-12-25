<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  artists: { type: Array, required: true },
})
</script>

<template>
  <section id="concert" class="concert" aria-labelledby="concert-title">
    <Container wide>
      <div class="concert__layout">
        <div aria-hidden="true">
          <Image
            class="concert__decor concert__decor--left"
            src="/images/concert/pattern-left.svg"
            :width="891"
            :height="855"
          />
          <Image
            class="concert__decor concert__decor--right"
            src="/images/concert/pattern-right.svg"
            :width="891"
            :height="855"
          />
        </div>

        <div class="concert__content">
          <Title id="concert-title" class="concert__title" white>{{ props.title }}</Title>

          <div class="concert__cards">
            <article v-for="artist in props.artists" :key="artist.name" class="concert__card">
              <Image
                class="concert__photo"
                :src="artist.photo"
                :width="632"
                :height="600"
              />
              <div class="concert__details">
                <h3 class="concert__artist">{{ artist.name }}</h3>
                <p class="concert__time">{{ artist.time }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.concert {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: $blue-700;
  color: $white;

  &__layout {
    position: relative;
  }

  &__decor {
    position: absolute;
    z-index: 0;
    width: 89.1rem;
    max-width: none;
    height: auto;
    pointer-events: none;
    user-select: none;

    @media (max-width: $tablet) {
      width: 60rem;
    }

    @media (max-width: $mobile) {
      width: 45rem;
    }

    &--left {
      top: 4.2rem;
      right: calc(50% + 28.5rem);
      clip-path: inset(0 0 32.3% 0);

      @media (max-width: $tablet) {
        right: calc(50% + 16rem);
      }

      @media (max-width: $mobile) {
        right: calc(50% + 8rem);
      }
    }

    &--right {
      bottom: -4.1rem;
      left: calc(50% + 45.7rem);

      @media (max-width: $tablet) {
        left: calc(50% + 20rem);
      }

      @media (max-width: $mobile) {
        left: calc(50% + 8rem);
      }
    }
  }

  &__content {
    position: relative;
    z-index: 1;
    display: grid;
    justify-items: center;
    gap: 7.5rem;
    padding: 9.6rem 0 11rem;

    @media (max-width: $tablet) {
      gap: 4.8rem;
      padding: 7rem 0 8rem;
    }

    @media (max-width: $mobile) {
      gap: 3.2rem;
      padding: 5.6rem 0 6.4rem;
    }
  }

  &__title.title {
    font-size: 6rem;

    @media (max-width: $tablet) {
      font-size: 4rem;
    }

    @media (max-width: $mobile) {
      font-size: 3.6rem;
    }
  }

  &__cards {
    display: grid;
    width: min(100%, 99.6rem);
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.4rem;

    @media (max-width: $mobile) {
      width: min(100%, 48.6rem);
      grid-template-columns: minmax(0, 1fr);
      gap: 3.2rem;
    }
  }

  &__card {
    display: grid;
    align-content: start;
    gap: 1.4rem;
  }

  &__photo {
    width: 100%;
    height: auto;
    aspect-ratio: 316 / 300;
    border-radius: 1.2rem;
    background-color: $white;
    object-fit: cover;
  }

  &__details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.4rem;
  }

  &__artist {
    margin: 0;
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 1.2;

    @media (max-width: $mobile) {
      font-size: 2.2rem;
    }
  }

  &__time {
    display: inline-flex;
    margin: 0;
    padding: 1rem 1.6rem;
    border-radius: 5rem;
    background-color: rgba($white, 0.2);
    backdrop-filter: blur(0.7rem);
    font-size: 1.6rem;
    font-weight: 600;
    line-height: 1.1;
    white-space: nowrap;
  }
}
</style>
