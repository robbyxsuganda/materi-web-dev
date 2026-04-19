<script>
import data from "../assets/data.json";
import ProductCard from "./ProductCard.vue";

export default {
  components: {
    ProductCard,
  },
  data() {
    return {
      products: data,
      number: 0,
    };
  },
  methods: {
    increment() {
      console.log("increment");

      this.number++;
    },
  },
};
</script>

<template>
  <!-- v-pre example -->
  <div v-pre>this is example of {{ v - pre }}</div>
  <!-- v-once example -->
  <div
    @click="increment"
    class="w-1/12 mt-5 justify-center py-2 px-4 border-2 border-black rounded-2xl text-sm font-medium text-white bg-gray-700 hover:bg-black shadow-[2px_2px_0px_rgba(0,0,0,1)]"
    v-once
  >
    {{ number }}
  </div>
  <div id="PAGE-HOME" class="min-h-screen flex items-center justify-center">
    <main class="my-5 bg-white grid grid-cols-4 gap-5">
      <!-- v-for example -->
      <div
        class="h-full flex flex-col justify-center items-center bg-yellow-400 border-2 border-black p-5 rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
        v-for="product in products"
        :key="product.id"
      >
        <ProductCard :product="product" />
      </div>
    </main>
  </div>
</template>
