<script setup>
import { ref, onBeforeUnmount } from "vue";

const timerID = ref(null);
const date = ref(new Date());

timerID.value = setInterval(() => {
  date.value = new Date();
}, 1000);

onBeforeUnmount(() => {
  clearInterval(timerID.value);
});
</script>

<template>
  <div class="App">
    <h1>Realtime Clock</h1>
    <hr />
    <h1>{{ date.toLocaleTimeString() }}</h1>
  </div>
</template>

<style>
.App {
  width: 500px;
  margin: 0 auto;
  text-align: center;
}
</style>
