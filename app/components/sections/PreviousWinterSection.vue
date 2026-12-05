<script setup>
import Image from '~/components/ui/Image.vue'
import Slider from '~/components/ui/Slider.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  photos: { type: Array, required: true },
  ui: { type: Object, required: true },
})
</script>

<template>
  <section id="previous-winter" class="previous-winter" aria-labelledby="previous-winter-title">
    <Container wide>
      <div class="previous-winter__divider" aria-hidden="true"></div>
    </Container>

    <Slider class="previous-winter__gallery" :items="props.photos" :ui="props.ui">
      <template #heading>
        <Title id="previous-winter-title" class="previous-winter__title" compact white>
          {{ props.title }}
        </Title>
      </template>

      <template #slide="{ item }">
        <Image
          class="previous-winter__photo"
          :src="item.src"
          :alt="item.alt"
          :width="1184"
          :height="824"
          :img-attrs="{ draggable: false }"
        />
      </template>
    </Slider>
  </section>
</template>

<style lang="scss">
.previous-winter {
  overflow: hidden;
  padding-bottom: 12.8rem;
  background-color: $blue-700;

  @media (max-width: $tablet) {
    padding-bottom: 8rem;
  }

  @media (max-width: $mobile) {
    padding-bottom: 6.4rem;
  }

  &__divider {
    border-top: 0.1rem solid $blue-50;
  }

  &__gallery {
    margin-top: 10.7rem;

    @media (max-width: $tablet) {
      margin-top: 7rem;
    }

    @media (max-width: $mobile) {
      margin-top: 5.6rem;
    }
  }

  &__title {
    max-width: 53.2rem;
  }

  &__photo {
    width: 100%;
    height: auto;
    aspect-ratio: 592 / 412;
    border-radius: 0.8rem;
    object-fit: cover;
    user-select: none;
  }
}
</style>
