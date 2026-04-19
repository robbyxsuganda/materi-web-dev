<script>
import LoginPage from "./components/LoginPage.vue";
import HomePage from "./components/HomePage.vue";

export default {
  components: {
    LoginPage,
    HomePage,
  },
  data() {
    return {
      isLoggedIn: false,
    };
  },
  methods: {
    login(email, password) {
      console.log(`Logging in with email: ${email} and password: ${password}`);
      this.isLoggedIn = true;
    },
    logout() {
      this.isLoggedIn = false;
    },
  },
};
</script>

<template>
  <div class="p-5">
    <!-- v-show example -->
    <LoginPage @login="login" v-show="!isLoggedIn" />
    <!-- v-if/v-else example -->
    <div v-if="isLoggedIn">
      <!-- v-slot example -->
      <NavBar @logout="logout">
        <template #firstSlot>First Slot</template>
        <template #secondSlot>Second Slot</template>
      </NavBar>
      <HomePage />
    </div>
  </div>
</template>
