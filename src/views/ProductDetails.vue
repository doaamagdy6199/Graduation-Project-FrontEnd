<template>
  <div v-if="product" class="product-details">
    <img :src="product.image" :alt="product.name" class="product-image" />

    <div class="details-content">
      <h1>{{ product.name }}</h1>
      <p class="price">💰 {{ product.price }} EGP</p>

      <p class="extra">{{ product.extra }}</p>

      <button class="add-btn" @click="addToCart(product)">
        🛒 Add to Cart
      </button>
      <router-link to="/ProductList" class="back-btn"
        >⬅ Back to Products</router-link
      >
    </div>
  </div>

  <div v-else class="not-found">
    <h2>❌ Loading or Product Not Found...</h2>
    <router-link to="/ProductList" class="back-btn">Go Back</router-link>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ProductDetails",
  data() {
    return {
      product: null,
    };
  },
  created() {
    this.fetchProduct();
  },
  methods: {
    async fetchProduct() {
      const id = this.$route.params.id;
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/products/${id}/`
        );
        console.log(response.data);
        this.product = response.data;
      } catch (error) {
        console.error("Error fetching product:", error);
        this.product = null;
      }
    },
    addToCart(product) {
      alert(`${product.name} added to cart!`);
    },
  },
};
</script>

<style scoped>
.product-details {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  padding: 50px;
  flex-wrap: wrap;
}

.product-image {
  width: 300px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.details-content {
  max-width: 400px;
  text-align: left;
}

.details-content h1 {
  font-size: 22px;
  color: #009999;
  margin-bottom: 10px;
}

.price {
  color: #009999;
  font-weight: bold;
  font-size: 18px;
}

.rating {
  color: #f5a623;
  margin: 10px 0;
}

.extra {
  font-size: 14px;
  color: #666;
}

.add-btn,
.back-btn {
  display: inline-block;
  margin-top: 15px;
  background-color: #009999;
  color: #fff;
  padding: 8px 14px;
  border-radius: 6px;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: 0.3s;
}

.add-btn:hover,
.back-btn:hover {
  background-color: #007777;
}

.not-found {
  text-align: center;
  margin-top: 100px;
}
</style>
