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
                :width="972"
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

      @media (max-width: $tablet) {
        right: calc(50% + 16rem);
      }

      @media (max-width: $mobile) {
        right: calc(50% + 10rem);
      }
    }

    &--right {
      bottom: -11.1rem;
      left: calc(50% + 49.8rem);

      @media (max-width: $tablet) {
        left: calc(50% + 20rem);
      }

      @media (max-width: $mobile) {
        left: calc(50% + 10rem);
      }
    }
  }

  &__content {
    position: relative;
    z-index: 1;
    display: grid;
    justify-items: center;
    gap: 7.5rem;
    padding: 9.6rem 0 14rem;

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
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
    gap: 1.6rem;
  }

  &__photo {
    width: 100%;
    height: auto;
    aspect-ratio: 486 / 300;
    border-radius: 1.2rem;
    background-color: $white;
    object-fit: cover;
  }

  &__details {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;

    @media (max-width: $tablet) {
      flex-wrap: wrap;
      gap: 1.2rem;
    }
  }

  &__card:nth-child(even) .concert__details {
    padding-inline: 1.6rem;

    @media (max-width: $tablet) {
      padding-inline: 0;
    }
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
    min-width: 15.4rem;
    min-height: 4.8rem;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding-inline: 2rem;
    border-radius: 5rem;
    background-color: rgba($white, 0.2);
    backdrop-filter: blur(0.7rem);
    font-size: 1.8rem;
    font-weight: 600;
    line-height: 1.1;
    white-space: nowrap;

    @media (max-width: $tablet) {
      min-width: 0;
      min-height: 4rem;
      padding-inline: 1.6rem;
      font-size: 1.6rem;
    }
  }
}
</style>
