<script>
export default {
  methods: {
    logout() {
      this.$emit("logout");
    },
  },
  emits: ["logout"],
};
</script>

<template>
  <!-- navbar -->
  <!-- global custom directive example -->
  <nav
    class="sticky top-0 z-10 p-3 bg-purple-400 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
    v-color="'red'"
  >
    <div class="flex justify-between items-center">
      <a class="text-2xl font-bold px-6 cursor-pointer">
        <span>Vue Introduction - Option</span>
      </a>
      <a class="text-2xl font-bold px-6 cursor-pointer">
        <slot name="firstSlot"></slot>
      </a>
      <a class="text-2xl font-bold px-6 cursor-pointer">
        <slot name="secondSlot"></slot>
      </a>
      <a
        class="text-2xl font-bold px-6 cursor-pointer hover:text-red-500"
        @click="logout"
      >
        <span>Logout</span>
      </a>
    </div>
  </nav>
  <br />
</template>
