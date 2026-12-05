<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  cards: { type: Array, required: true },
})
</script>

<template>
  <section id="master-classes" class="master-classes" aria-labelledby="master-classes-title">
    <Container wide class="master-classes__container">
      <div class="master-classes__content">
        <header class="master-classes__heading">
          <Title id="master-classes-title" tag="h2" pale>{{ props.title }}</Title>
          <p class="master-classes__subtitle">{{ props.subtitle }}</p>
        </header>

        <div class="master-classes__cards">
          <article v-for="card in props.cards" :key="card.name" class="master-classes__card">
            <div class="master-classes__card-main">
              <div class="master-classes__photo">
                <Image
                  :src="card.photo"
                  :alt="card.photoAlt"
                  :width="352"
                  :height="352"
                  loading="lazy"
                  class="master-classes__photo-image"
                />
              </div>

              <div class="master-classes__details">
                <h3 class="master-classes__name">{{ card.name }}</h3>

                <div class="master-classes__info">
                  <div class="master-classes__date">
                    <span class="master-classes__calendar" aria-hidden="true">
                      <Image src="/images/calendar.svg" alt="" :width="18" :height="18" />
                    </span>
                    <span>{{ card.date }}</span>
                  </div>
                  <span class="master-classes__time">{{ card.time }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.master-classes {
  padding: 12rem 0 14rem;
  background: $red-500;
  &__content {
    display: flex;
    flex-direction: column;
    gap: 4.4rem;
  }
  &__heading {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }
  &__subtitle {
    margin: 0;
    color: $white;
    font-family: $finlandica-text;
    font-size: 1.8rem;
    font-weight: 600;
    line-height: 1.2;
  }
  &__cards {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2.4rem;
    @media (max-width: $tablet) {
      gap: 2.4rem;
    }
  }
  &__card {
    display: flex;
    flex: 0 1 calc((100% - 4.8rem) / 3);
    min-width: 0;
    max-width: 38.2rem;
    flex-direction: column;
    align-items: stretch;
    padding: 1.4rem 1.4rem 2.8rem;
    border: 0.2rem solid $blue-50;
    border-radius: 2rem;
    @media (max-width: $tablet) {
      width: 100%;
      flex-basis: 100%;
      max-width: 48rem;
    }
    @media (max-width: $mobile) {
      padding: 1.2rem 1.2rem 2.4rem;
    }
  }
  &__card-main {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  &__photo {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 1.2rem;
    background: $white;
  }
  &__photo-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    object-position: center;
  }
  &__details {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }
  &__name {
    margin: 0;
    color: $white;
    font-family: $finlandica-text;
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 1.05;
    @media (max-width: $mobile) {
      font-size: 2.2rem;
    }
  }
  &__info {
    display: flex;
    min-height: 5.7rem;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.2rem;
    padding-top: 2rem;
    border-top: 0.1rem solid rgba($white, 0.24);
  }
  &__date {
    display: inline-flex;
    min-width: 0;
    align-items: center;
    gap: 1.2rem;
    color: $white;
    font-family: $finlandica-text;
    font-size: 1.8rem;
    font-weight: 600;
    line-height: 1.1;
    white-space: nowrap;
  }
  &__calendar {
    display: inline-flex;
    width: 3.6rem;
    height: 3.6rem;
    flex: 0 0 3.6rem;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba($white, 0.21);
  }
  &__time {
    display: inline-flex;
    min-height: 3.6rem;
    flex: 0 0 auto;
    align-items: center;
    padding: 0 1.6rem;
    border-radius: 5rem;
    background: rgba($white, 0.21);
    color: $white;
    font-family: $finlandica-text;
    font-size: 1.8rem;
    font-weight: 600;
    line-height: 1.1;
    white-space: nowrap;
    @media (max-width: $mobile) {
      padding: 0 1.2rem;
    }
  }
  @media (max-width: $tablet) {
    padding: 9rem 0 11rem;
  }
  &__container {
    @media (max-width: $tablet) {
      width: 100%;
      min-width: 0;
      max-width: 100%;
      padding: 0 2.8rem;
      box-sizing: border-box;
    }
    @media (max-width: $mobile) {
      padding: 0 2rem;
    }
  }
  @media (max-width: $mobile) {
    padding: 7rem 0 9rem;
  }
  &__date,
    &__time {
    @media (max-width: $mobile) {
      font-size: 1.6rem;
    }
  }
}
</style>
