<script setup>
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'
import 'swiper/css'

const props = defineProps({
  items: { type: Array, required: true },
  ui: { type: Object, required: true },
  desktopBreakpoint: { type: Number, default: 1024 },
})

const isDesktop = ref(false)
const id = useId()
const previousId = `${id}-previous`
const nextId = `${id}-next`
const navigation = { prevEl: `#${previousId}`, nextEl: `#${nextId}` }
let desktopQuery

function updateLayout() {
  isDesktop.value = desktopQuery.matches
}

onMounted(() => {
  desktopQuery = window.matchMedia(`(min-width: ${props.desktopBreakpoint}px)`)
  updateLayout()
  desktopQuery.addEventListener('change', updateLayout)
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', updateLayout)
})
</script>

<template>
  <div class="slider">
    <Container wide>
      <div class="slider__header">
        <slot name="heading" />

        <div v-if="isDesktop" class="slider__controls">
          <button
            :id="previousId"
            class="slider__arrow swiper-button-prev"
            type="button"
            :aria-label="props.ui.sliderPrevious"
          ></button>
          <button
            :id="nextId"
            class="slider__arrow swiper-button-next"
            type="button"
            :aria-label="props.ui.sliderNext"
          ></button>
        </div>
      </div>
    </Container>

    <Container v-if="isDesktop" wide>
      <Swiper
        class="slider__swiper"
        :modules="[Navigation]"
        :slides-per-view="2"
        :space-between="16"
        :navigation="navigation"
        :watch-overflow="true"
        :resistance-ratio="0"
      >
        <SwiperSlide v-for="(item, index) in props.items" :key="index">
          <slot name="slide" :item="item" :index="index" />
        </SwiperSlide>
      </Swiper>
    </Container>

    <div v-else class="slider__native" tabindex="0">
      <div v-for="(item, index) in props.items" :key="index" class="slider__native-slide">
        <slot name="slide" :item="item" :index="index" />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.slider {
  --slider-gutter: max(3rem, calc((100% - 120rem) / 2));

  @media (max-width: $laptop) {
    --slider-gutter: max(4.5rem, calc((100% - 120rem) / 2));
  }

  @media (max-width: $tablet) {
    --slider-gutter: 2.4rem;
  }

  @media (max-width: $mobile) {
    --slider-gutter: 2rem;
  }

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.2rem;
    margin-bottom: 2.7rem;

    @media (max-width: $mobile) {
      margin-bottom: 2rem;
    }
  }

  &__controls {
    display: flex;
    flex-shrink: 0;
    gap: 1.2rem;
    padding-bottom: 1rem;
  }

  &__arrow {
    display: grid;
    width: 3.8rem;
    height: 3.8rem;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background-color: $blue-500;
    color: $white;
    cursor: pointer;
    transition: opacity 150ms ease;

    &:hover:not(:disabled) {
      opacity: 0.8;
    }

    &:focus-visible {
      outline: 0.2rem solid $white;
      outline-offset: 0.3rem;
    }

    &:disabled {
      cursor: default;
      opacity: 0.55;
    }
  }

  &__arrow > .swiper-navigation-icon {
    width: 1rem;
    height: 1.8rem;
  }

  &__arrow.swiper-button-prev > .swiper-navigation-icon {
    transform: scaleX(-1);
  }

  &__swiper.swiper {
    overflow: visible;
  }

  &__native {
    display: flex;
    gap: 1.6rem;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__native-slide {
    width: min(59.2rem, calc(100% - var(--slider-gutter) - 3.2rem));
    flex-shrink: 0;

    &:first-child {
      margin-inline-start: var(--slider-gutter);
    }

    &:last-child {
      margin-inline-end: var(--slider-gutter);
    }

    @media (max-width: $tablet) {
      width: min(48rem, calc(100% - var(--slider-gutter) - 3.2rem));
    }

    @media (max-width: $mobile) {
      width: min(34rem, calc(100% - var(--slider-gutter) - 3.2rem));
    }
  }
}
</style>
