<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  note: { type: String, required: true },
})
</script>

<template>
  <section id="schedule" class="schedule" aria-labelledby="schedule-title">
    <Container wide>
      <div class="schedule__layout">
        <div aria-hidden="true">
          <Image
            class="schedule__texture schedule__texture--left"
            src="/images/schedule/bg-texture-left.png"
            :width="1571"
            :height="1063"
          />
          <Image
            class="schedule__texture schedule__texture--right"
            src="/images/schedule/bg-texture-right.png"
            :width="1571"
            :height="1063"
          />
          <Image
            class="schedule__decor schedule__decor--color"
            src="/images/schedule/decor.svg"
            :width="1244"
            :height="1244"
          />
          <Image
            class="schedule__decor schedule__decor--gold"
            src="/images/schedule/decor-gold.svg"
            :width="891"
            :height="855"
          />
        </div>

        <div class="schedule__content">
          <Title id="schedule-title" white>{{ props.title }}</Title>

          <div class="schedule__program">
            <ol class="schedule__list" role="list">
              <li v-for="item in props.items" :key="item.time" class="schedule__item">
                <span class="schedule__time">{{ item.time }}</span>
                <span class="schedule__name" :aria-describedby="item.unconfirmed ? 'schedule-note' : undefined">
                  {{ item.name }}<span v-if="item.unconfirmed" aria-hidden="true">*</span>
                </span>
              </li>
            </ol>

            <p id="schedule-note" class="schedule__note">
              <span aria-hidden="true">*</span> {{ props.note }}
            </p>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.schedule {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: $blue-700;
  color: $white;

  &__layout {
    position: relative;
  }

  &__texture,
  &__decor {
    position: absolute;
    max-width: none;
    height: auto;
    pointer-events: none;
    user-select: none;
  }

  &__texture {
    z-index: 0;
    width: 157.1rem;
    mix-blend-mode: screen;

    &--left {
      top: 5.6rem;
      left: calc(50% - 163.4rem);
    }

    &--right {
      top: -35.2rem;
      left: calc(50% + 15.5rem);
    }
  }

  &__decor {
    @media (max-width: $tablet) {
      opacity: 0.55;
    }

    &--color {
      z-index: 1;
      top: -8.4rem;
      left: calc(50% + 19.2rem);
      width: 124.4rem;

      @media (max-width: $tablet) {
        top: auto;
        bottom: -28rem;
        left: calc(50% + 11rem);
        width: 74rem;
      }

      @media (max-width: $mobile) {
        bottom: -18rem;
        left: calc(50% + 4rem);
        width: 49rem;
      }
    }

    &--gold {
      z-index: 2;
      top: 7.6rem;
      left: calc(50% + 10.4rem);
      width: 89.1rem;

      @media (max-width: $tablet) {
        top: auto;
        bottom: -14rem;
        left: calc(50% + 6rem);
        width: 53rem;
      }

      @media (max-width: $mobile) {
        bottom: -9rem;
        left: calc(50% + 0.5rem);
        width: 35rem;
      }
    }
  }

  &__content {
    position: relative;
    z-index: 3;
    display: grid;
    gap: 4.4rem;
    width: min(100%, 79.2rem);
    padding: 9.6rem 0;

    @media (max-width: $tablet) {
      gap: 3.6rem;
      padding: 7rem 0;
    }

    @media (max-width: $mobile) {
      gap: 2.8rem;
      padding: 5.6rem 0;
    }
  }

  &__program,
  &__list {
    display: grid;
    gap: 1.6rem;
  }

  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: grid;
    grid-template-columns: 14rem minmax(0, 1fr);
    align-items: center;
    gap: 1.8rem;

    @media (max-width: $tablet) {
      grid-template-columns: 12rem minmax(0, 1fr);
    }

    @media (max-width: $mobile) {
      grid-template-columns: 1fr;
      gap: 0.8rem;
    }
  }

  &__time {
    font-family: $jost;
    font-size: 2rem;
    font-weight: 700;
    letter-spacing: 0.072rem;
    line-height: 1;
    white-space: nowrap;

    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }

  &__name {
    justify-self: start;
    max-width: 100%;
    padding: 1.6rem 2.8rem;
    border-radius: 4rem;
    background-color: $white;
    color: $blue-700;
    font-family: $finlandica-text;
    font-size: 2rem;
    font-weight: 600;
    line-height: 1.1;

    @media (max-width: $mobile) {
      padding: 1rem 1.8rem;
      font-size: 1.6rem;
    }
  }

  &__note {
    margin: 0;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.1;

    span {
      font-size: 1.8rem;
    }
  }
}
</style>
