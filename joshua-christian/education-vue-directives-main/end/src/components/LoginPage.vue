<script>
export default {
  data() {
    return {
      email: "",
      password: "",
      loginTitle: `<h1 class="text-2xl font-bold text-center mb-4">Login</h1>`,
    };
  },
  methods: {
    login() {
      this.$emit("login", this.email, this.password);
    },
  },
};
</script>

<template>
  <!-- login -->
  <div class="min-h-screen flex items-center justify-center w-full">
    <div
      class="px-8 py-6 w-1/3 bg-blue-400 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
    >
      <!-- v-html example -->
      <div v-html="loginTitle"></div>
      <!-- v-on example -->
      <form @submit.prevent="login">
        <div class="mb-4">
          <!-- v-text example -->
          <label for="email" class="block text-sm font-medium"
            >Email Address : <b v-text="email"></b
          ></label>
          <!-- v-model example -->
          <input
            type="email"
            id="email"
            class="bg-white w-full px-3 py-2 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            placeholder="your@email.com"
            v-model="email"
          />
        </div>
        <div class="mb-4">
          <label for="password" class="block text-sm font-medium"
            >Password : <b>{{ password }}</b></label
          >
          <input
            type="password"
            id="password"
            class="bg-white w-full px-3 py-2 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            placeholder="Enter your password"
            v-model="password"
          />
        </div>
        <button
          class="w-full mt-5 justify-center py-2 px-4 border-2 border-black rounded-2xl text-sm font-medium text-white bg-gray-700 hover:bg-black shadow-[2px_2px_0px_rgba(0,0,0,1)]"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>
