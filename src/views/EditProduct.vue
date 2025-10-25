<template>
  <div class="form-container">
    <h2>✏️ Edit Product</h2>
    <form @submit.prevent="updateProduct">
      <label>Product Name:</label>
      <input v-model="product.name" required />

      <label>Price:</label>
      <input v-model="product.price" required type="number" />

      <label>Image URL:</label>
      <input v-model="product.image" required />

      <label>Description:</label>
      <textarea v-model="product.description"></textarea>

      <button type="submit">Update Product</button>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "EditProduct",
  data() {
    return {
      product: {
        name: "",
        price: "",
        image: "",
        description: "",
      },
    };
  },
  async created() {
    const id = this.$route.params.id;
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/products/${id}/`
      );
      this.product = response.data;
    } catch (error) {
      console.error("❌ Failed to load product", error);
    }
  },
  methods: {
    async updateProduct() {
      const id = this.$route.params.id;
      try {
        await axios.put(
          `http://127.0.0.1:8000/api/products/update/${id}/`,
          this.product
        );
        alert("✅ Product updated successfully!");
        this.$router.push("/admin");
      } catch (error) {
        console.error(error);
        alert("❌ Failed to update product!");
      }
    },
  },
};
</script>

<style scoped>
.form-container {
  width: 400px;
  margin: 50px auto;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
label {
  display: block;
  margin-top: 10px;
}
textarea {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
}
button {
  margin-top: 15px;
  background-color: #009999;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 6px;
}
button:hover {
  background-color: #007777;
}
</style>
