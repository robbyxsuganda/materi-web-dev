<script>
const hover = {
  mounted: (el) => el.classList.add("hover:bg-yellow-800"),
};

export default {
  props: {
    product: Object,
  },
  // local custom directives example
  directives: {
    hover,
  },
};
</script>

<template>
  <div class="flex flex-1">
    <!-- v-bind example -->
    <img
      :src="product.imgUrl"
      class="border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
    />
  </div>
  <div class="flex flex-col divide-y divide-black">
    <!-- local custom directives example -->
    <b class="mt-5" v-hover>{{ product.name }}</b>
    <p class="line-clamp-3">
      {{ product.description }}
    </p>
  </div>
</template>
