<template>
  <nav class="navbar">
    <router-link to="/" class="nav-link">🏠 Home</router-link>
    <router-link to="/productlist" class="nav-link"
      >📦 Product List</router-link
    >
    <router-link to="/addproduct" class="nav-link">➕ Add Product</router-link>
    <router-link to="/editproduct" class="nav-link"
      >✏️ Edit Product</router-link
    >
    <button @click="logoutUser">Logout</button>
  </nav>
</template>

<script>
export default {
  name: "MyNavbar",
  methods: {
    logoutUser() {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      this.$router.push("/login"); // رجّعيه لصفحة اللوجين
    },
  },
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  gap: 15px;
  background-color: #f0f0f0;
  padding: 12px;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.nav-link {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: 0.2s;
}

.nav-link:hover {
  color: turquoise;
}

.router-link-active {
  font-weight: bold;
  color: turquoise;
}
</style>
