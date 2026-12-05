<script setup>
const props = defineProps({
  title: { type: String, required: true },
  time: { type: String, required: true },
})
</script>

<template>
  <section id="mass-training" class="mass-training" aria-labelledby="mass-training-title">
    <Container wide>
      <Title id="mass-training-title">{{ props.title }}</Title>
      <p class="mass-training__time">{{ props.time }}</p>
    </Container>
  </section>
</template>

<style lang="scss" scoped>
.mass-training {
  padding: 8rem 0;
  background-color: $blue-50;
  color: $blue-700;

  @media (max-width: $tablet) {
    padding: 5.6rem 0;
  }
}

.mass-training__time {
  margin: 1.6rem 0 0;
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.1;
}
</style>
