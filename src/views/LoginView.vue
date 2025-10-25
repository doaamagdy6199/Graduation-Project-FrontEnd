<template>
  <div class="login-container">
    <h2>🔐 Login</h2>
    <form @submit.prevent="loginUser">
      <input type="text" v-model="username" placeholder="Username" required />
      <input
        type="password"
        v-model="password"
        placeholder="Password"
        required
      />
      <button type="submit">Login</button>
    </form>

    <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      username: "",
      password: "",
      errorMsg: "",
    };
  },
  methods: {
    async loginUser() {
      try {
        const res = await axios.post("http://127.0.0.1:8000/api/token/", {
          username: this.username,
          password: this.password,
        });

        // ✅ Store token in localStorage
        localStorage.setItem("access", res.data.access);
        localStorage.setItem("refresh", res.data.refresh);

        // ✅ Redirect to Profile Page
        this.$router.push("/profile");
      } catch (err) {
        this.errorMsg = "❌ Username or password is incorrect";
      }
    },
  },
};
</script>

<style scoped>
.login-container {
  width: 300px;
  margin: 50px auto;
  text-align: center;
}
input {
  display: block;
  width: 100%;
  margin: 10px 0;
  padding: 8px;
}
button {
  padding: 8px 15px;
  background: teal;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 5px;
}
.error {
  color: red;
  margin-top: 10px;
}
</style>
