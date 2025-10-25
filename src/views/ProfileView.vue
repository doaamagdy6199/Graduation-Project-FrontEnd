<template>
  <div>
    <h2>👤 User Profile</h2>
    <div v-if="profile">
      <p><strong>ID:</strong> {{ profile.id }}</p>
      <p><strong>Username:</strong> {{ profile.username }}</p>
      <p><strong>Email:</strong> {{ profile.email }}</p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      profile: null,
    };
  },
  async mounted() {
    try {
      const token = localStorage.getItem("access");

      const res = await axios.get("http://127.0.0.1:8000/api/auth/profile/", {
        headers: { Authorization: `Bearer ${token}` },
      });

      this.profile = res.data;
    } catch (err) {
      console.log("Error loading profile", err);
    }
  },
};
</script>
