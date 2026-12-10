<script setup>
defineProps({
  title: String,
});
</script>

<template>
  <main class="main">
    <form class="form">
      <h1 class="title">{{ title }}</h1>
      <slot></slot>
    </form>

    <slot name="after-form"></slot>
  </main>
</template>

<style scoped>
.main {
  min-height: 100vh;
  margin: 0;
  padding: 24px;
  display: grid;
  place-items: center;
  background-color: #edf4ef;
  border: 10px solid #d4e3d8;
  border-radius: 20px;
}
.title {
  text-align: center;
  font-size: 30px;
  font-family: "Roboto", Arial, sans-serif;
  font-weight: bold;
}
.form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background-color: #eef9f1;
  border: 5px solid #d4e3d8;
  border-radius: 20px;
  padding: 30px;
}
</style>
