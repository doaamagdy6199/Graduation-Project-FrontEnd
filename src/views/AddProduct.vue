<template>
  <div class="add-product">
    <h2>➕ Add New Product</h2>

    <form @submit.prevent="addProduct">
      <div class="form-group">
        <label>Product Name:</label>
        <input v-model="newProduct.name" type="text" required />
      </div>

      <div class="form-group">
        <label>Price (EGP):</label>
        <input v-model="newProduct.price" type="number" required />
      </div>

      <div class="form-group">
        <label>Image URL:</label>
        <input v-model="newProduct.image" type="text" required />
      </div>

      <div class="form-group">
        <label>Description / Extra Info:</label>
        <textarea v-model="newProduct.extra" rows="3"></textarea>
      </div>

      <div class="form-group">
        <label>Rating:</label>
        <input
          v-model="newProduct.rating"
          type="number"
          step="0.1"
          min="0"
          max="5"
        />
      </div>

      <div class="form-group">
        <label>Reviews Count:</label>
        <input v-model="newProduct.reviews" type="text" />
      </div>

      <button type="submit" class="add-btn">Add Product</button>
    </form>
  </div>
</template>
<script>
import axios from "axios";

export default {
  name: "AddProduct",
  data() {
    return {
      newProduct: {
        name: "",
        price: "",
        image: "",
        extra: "",
        rating: "",
        reviews: "",
      },
    };
  },
  methods: {
    async addProduct() {
      try {
        await axios.post(
          "http://127.0.0.1:8000/api/products/add/",
          this.newProduct
        );
        alert("✅ Product added successfully!");
        this.$router.push("/admin"); // ترجع للداشبورد
      } catch (error) {
        console.error(error);
        alert("❌ Failed to add product!");
      }
    },
  },
};
</script>

<style scoped>
.add-product {
  max-width: 500px;
  margin: 40px auto;
  background-color: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  color: #009999;
}

.form-group {
  margin-bottom: 15px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

input,
textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.add-btn {
  width: 100%;
  background-color: #009999;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.add-btn:hover {
  background-color: #007777;
}
</style>
