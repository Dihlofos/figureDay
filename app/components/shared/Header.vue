<script setup>
defineProps({
  navigation: { type: Object, required: true },
  ui: { type: Object, required: true },
})

const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <Container wide>
      <div class="header__inner">
        <NuxtLink to="/" class="header__logo">
          <Image
            class="header__logo-image"
            src="/images/logos/figure-day.svg"
            alt="День фигурного катания в Лужниках"
            :width="127"
            :height="48"
            loading="eager"
          />
        </NuxtLink>
        <Navigation :navigation="navigation" :ui="ui" />
      </div>
    </Container>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1020;
  background: transparent;
  transition: padding 250ms ease;
  padding: 2rem 0;
  @media (max-width: $tablet) {
    background: transparent;
    padding: 0;
  }
  &--scrolled {
    padding: 1rem 0;
    @media (max-width: $tablet) {
      padding: 0;
      backdrop-filter: none;
      box-shadow: none;
    }
  }
  &__inner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.6rem;
    @media (max-width: $tablet) {
      justify-content: center;
      min-height: 0;
    }
  }
  &__logo {
    display: block;
    flex-shrink: 0;
    padding: 0.6rem 1.2rem;
    border-radius: 1.2rem;
    background: $blue-700;
    @media (max-width: $tablet) {
      display: none;
    }
  }
  &__logo-image {
    display: block;
    width: 12.7rem;
    height: 4.8rem;
  }
}
</style>
