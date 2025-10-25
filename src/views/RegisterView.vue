<template>
  <div class="register">
    <h2>📝 Create Account</h2>
    <form @submit.prevent="register">
      <input v-model="username" type="text" placeholder="Username" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        required
      />
      <button type="submit">Register</button>
    </form>

    <p v-if="message" class="msg">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: "",
      email: "",
      password: "",
      message: "",
    };
  },
  methods: {
    async register() {
      try {
        // const res = await this.$api.post("auth/register/", {
        //   username: this.username,
        //   email: this.email,
        //   password: this.password,
        // });
        this.message = "✅ Account created successfully!";
      } catch (err) {
        this.message = "❌ Error: Username or email already exists!";
      }
    },
  },
};
</script>

<style scoped>
.register {
  text-align: center;
  margin-top: 30px;
}
.register input {
  display: block;
  margin: 10px auto;
  padding: 8px;
  width: 250px;
}
button {
  padding: 10px 15px;
  background-color: #009999;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
.msg {
  margin-top: 15px;
  font-weight: bold;
}
</style>
