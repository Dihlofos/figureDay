<script setup>
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  description: { type: Array, required: true },
  registrationLabel: { type: String, required: true },
  note: { type: String, required: true },
  cards: { type: Array, required: true },
})
</script>

<template>
  <section id="master-classes" class="master-classes" aria-labelledby="master-classes-title">
    <Container wide>
      <div class="master-classes__layout">
        <Image
          class="master-classes__decor"
          src="/images/mk/decor-gold.svg"
          :width="983"
          :height="943"
          aria-hidden="true"
        />

        <div class="master-classes__content">
          <header class="master-classes__heading">
            <Title id="master-classes-title" white>{{ props.title }}</Title>
            <div class="master-classes__description">
              <p v-for="line in props.description" :key="line">{{ line }}</p>
            </div>
          </header>

          <div class="master-classes__program">
            <div class="master-classes__cards">
              <article v-for="card in props.cards" :key="card.name" class="master-classes__card">
                <Image
                  :src="card.photo"
                  :alt="card.photoAlt"
                  :width="700"
                  :height="704"
                  class="master-classes__photo"
                />
                <div class="master-classes__details">
                  <h3
                    class="master-classes__name"
                    :aria-describedby="card.unconfirmed ? 'master-classes-note' : undefined"
                  >
                    {{ card.name }}<span v-if="card.unconfirmed" aria-hidden="true">*</span>
                  </h3>

                  <div class="master-classes__info">
                    <span class="master-classes__time">{{ card.time }}</span>
                    <a
                      v-if="card.registrationHref"
                      class="master-classes__registration"
                      :href="card.registrationHref"
                    >
                      {{ props.registrationLabel }}
                    </a>
                    <button v-else class="master-classes__registration" type="button" disabled>
                      {{ props.registrationLabel }}
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <p id="master-classes-note" class="master-classes__note">
              <span aria-hidden="true">*</span> {{ props.note }}
            </p>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.master-classes {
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
    top: 12rem;
    left: calc(50% - 12.6rem);
    width: 98.3rem;
    max-width: none;
    height: auto;
    pointer-events: none;
    user-select: none;

    @media (max-width: $tablet) {
      top: auto;
      bottom: -8rem;
      left: calc(50% - 8rem);
      width: 70rem;
    }

    @media (max-width: $mobile) {
      width: 48rem;
    }
  }

  &__content {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 4.4rem;
    padding: 9.6rem 0 12rem;

    @media (max-width: $tablet) {
      gap: 3.6rem;
      padding: 7rem 0 8rem;
    }

    @media (max-width: $mobile) {
      gap: 2.8rem;
      padding: 5.6rem 0 6.4rem;
    }
  }

  &__heading {
    display: grid;
    gap: 2.4rem;
  }

  &__description {
    font-family: $finlandica-text;
    font-size: 2rem;
    font-weight: 500;
    line-height: 1.2;

    p {
      margin: 0;
    }

    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }

  &__program {
    display: grid;
    gap: 1rem;
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 38.2rem));
    gap: 2.4rem;

    @media (max-width: $tablet) {
      gap: 1.6rem;
    }

    @media (max-width: $mobile) {
      grid-template-columns: minmax(0, 1fr);
      gap: 2.4rem;
    }
  }

  &__card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 2rem;
    padding: 1.4rem 1.4rem 2.8rem;
    border: 0.2rem solid $blue-50;
    border-radius: 2rem;
    background-color: $red-500;

    @media (max-width: $mobile) {
      padding: 1.2rem 1.2rem 2.4rem;
    }
  }

  &__photo {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 350 / 352;
    border-radius: 1.2rem;
    background-color: $white;
    object-fit: cover;
  }

  &__details {
    display: grid;
    gap: 1.6rem;
    margin-top: auto;
  }

  &__name {
    margin: 0;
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
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1.2rem;
    padding-top: 2rem;
    border-top: 0.1rem solid rgba($white, 0.24);
  }

  &__time,
  &__registration {
    display: inline-flex;
    min-height: 4.8rem;
    align-items: center;
    justify-content: center;
    border-radius: 5rem;
    font-family: $finlandica-text;
    white-space: nowrap;
  }

  &__time {
    padding-inline: 2rem;
    background-color: rgba($white, 0.21);
    font-size: 1.8rem;
    font-weight: 600;
    line-height: 1.1;

    @media (max-width: $tablet) {
      padding-inline: 1.2rem;
    }

    @media (max-width: $mobile) {
      font-size: 1.6rem;
    }
  }

  &__registration {
    padding-inline: 2.8rem;
    border: 0;
    background-color: $white;
    color: $blue-700;
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.1;
    text-decoration: none;
    text-transform: uppercase;

    &:hover:not(:disabled) {
      background-color: $blue-50;
    }

    &:focus-visible {
      outline: 0.2rem solid $white;
      outline-offset: 0.3rem;
    }

    &:disabled {
      cursor: not-allowed;
      background-color: $blue-50;
    }

    @media (max-width: $tablet) {
      padding-inline: 1.6rem;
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
