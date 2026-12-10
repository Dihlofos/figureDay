<script setup>
import Image from '~/components/ui/Image.vue'

defineProps({
  bottomAligned: { type: Boolean, default: false },
})
</script>

<template>
  <div class="hero-backdrop" :class="{ 'hero-backdrop--bottom-aligned': bottomAligned }" aria-hidden="true">
    <Image
      class="hero-backdrop__decor hero-backdrop__corner"
      src="/images/hero/right-top-decor.svg"
      :width="189"
      :height="189"
      loading="eager"
    />

    <Container wide class="hero-backdrop__container">
      <div class="hero-backdrop__frame">
        <Image
          class="hero-backdrop__texture hero-backdrop__texture--left"
          src="/images/hero/bg-texture-left.png"
          :width="1527"
          :height="662"
          loading="eager"
        />
        <Image
          class="hero-backdrop__texture hero-backdrop__texture--right"
          src="/images/hero/bg-texture-right.png"
          :width="1523"
          :height="662"
          loading="eager"
        />
        <Image
          class="hero-backdrop__decor hero-backdrop__left"
          src="/images/hero/left-bottom-decor.svg"
          :width="414"
          :height="276"
          loading="eager"
        />
        <Image
          class="hero-backdrop__decor hero-backdrop__right"
          src="/images/hero/main-decor.svg"
          :width="1046"
          :height="1046"
          loading="eager"
        />
      </div>
    </Container>
  </div>
</template>

<style lang="scss">
.hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  user-select: none;
}

.hero-backdrop--bottom-aligned {
  --hero-left-bottom: -7.5rem;
  --hero-right-top: auto;
  --hero-right-bottom: -62.9rem;
}

.hero-backdrop__container,
.hero-backdrop__frame {
  height: 100%;
}

.hero-backdrop__frame {
  position: relative;
}

.hero-backdrop__texture,
.hero-backdrop__decor {
  position: absolute;
  max-width: none;
}

.hero-backdrop__texture {
  z-index: 0;
  top: 0;
  width: auto;
  height: 100%;
  mix-blend-mode: screen;

  &--left {
    right: calc(50% - 6.7rem);
  }

  &--right {
    left: calc(50% + 6.5rem);
  }
}

.hero-backdrop__decor {
  z-index: 1;
  height: auto;
}

.hero-backdrop__corner {
  top: 0;
  right: 0;
  width: 18.9rem;

  @media (max-width: $tablet) {
    width: 12rem;
  }

  @media (max-width: $mobile) {
    display: none;
  }
}

.hero-backdrop__left {
  bottom: var(--hero-left-bottom, -8.6rem);
  left: -20.6rem;
  width: 41.4rem;

  @media (max-width: $tablet) {
    bottom: -5.6rem;
    left: -16rem;
    width: 28rem;
  }

  @media (max-width: $mobile) {
    left: -2rem;
    width: 22rem;
  }
}

.hero-backdrop__right {
  top: var(--hero-right-top, 25.6rem);
  bottom: var(--hero-right-bottom, auto);
  left: calc(100% - 44.2rem);
  width: 104.6rem;

  @media (max-width: $tablet) {
    top: auto;
    bottom: -34rem;
    left: calc(100% - 17rem);
    width: 60rem;
  }

  @media (max-width: $mobile) {
    bottom: -22rem;
    left: calc(100% - 10rem);
    width: 40rem;
  }
}
</style>
