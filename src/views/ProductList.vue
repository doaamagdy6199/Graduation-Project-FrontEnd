<template>
  <div class="product-list">
    <h2>🛍️ Our Products</h2>

    <!-- ✅ المنتجات -->
    <div class="product-grid">
      <div
        v-for="(product, index) in products"
        :key="product.id || index"
        class="product-card"
      >
        <router-link :to="`/products/${product.id || index + 1}`">
          <img
            :src="
              product.image.startsWith('http')
                ? product.image
                : `http://127.0.0.1:8000/media/${product.image}`
            "
            alt="product image"
            class="product-image clickable"
          />
        </router-link>

        <h3>{{ product.name || "Unnamed Product" }}</h3>
        <p class="price">{{ product.price || "Not Available" }} EGP</p>
        <p class="extra">{{ product.extra || "No description available" }}</p>
        <!-- <p class="rating">
          ⭐ {{ product.rating || 0 }} ({{ product.reviews || 0 }} reviews)
        </p> -->

        <button @click="addToCart(product)" class="add-btn">Add to Cart</button>
      </div>
    </div>

    <!-- ✅ الكارت تحت المنتجات -->
    <div class="cart">
      <h2>🛒 Your Cart</h2>

      <div v-if="cart.length === 0">No items in cart yet</div>

      <ul v-else>
        <li v-for="(item, i) in cart" :key="i" class="cart-item">
          <span
            >{{ item.name }} - <strong>{{ item.price }} EGP</strong></span
          >

          <div class="quantity-controls">
            <button @click="decreaseQuantity(item)">−</button>
            <span>{{ item.quantity }}</span>
            <button @click="increaseQuantity(item)">+</button>
          </div>

          <button @click="removeFromCart(item)" class="remove-btn">🗑️</button>
        </li>
      </ul>

      <!-- ✅ إجمالي السعر + تشيك آوت -->
      <div v-if="cart.length > 0" class="cart-summary">
        <h3>💰 Total: {{ cartTotal }} EGP</h3>
        <button @click="checkout" class="checkout-btn">✅ Checkout</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ProductList",
  data() {
    return {
      cart: [],
      products: [],
      loading: true,
    };
  },
  computed: {
    // ✅ حساب إجمالي الكارت
    cartTotal() {
      return this.cart
        .reduce((total, item) => total + item.price * item.quantity, 0)
        .toFixed(2);
    },
  },
  methods: {
    async getProducts() {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/products/");
        this.products = res.data;
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        this.loading = false;
      }
    },

    loadCart() {
      this.cart = JSON.parse(localStorage.getItem("cart")) || [];
    },

    addToCart(product) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const exists = cart.find((item) => item.id === product.id);

      if (!exists) {
        cart.push({ ...product, quantity: 1 });
      } else {
        exists.quantity += 1;
      }
      localStorage.setItem("cart", JSON.stringify(cart));
      this.loadCart();
    },

    increaseQuantity(item) {
      item.quantity++;
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },

    decreaseQuantity(item) {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        this.removeFromCart(item);
      }
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },

    removeFromCart(item) {
      this.cart = this.cart.filter((p) => p.id !== item.id);
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },

    checkout() {
      this.$router.push("/checkout");
    },
  },

  mounted() {
    this.getProducts();
    this.loadCart();
  },
};
</script>

<style scoped>
.product-list {
  padding: 20px;
  text-align: center;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
  margin-top: 30px;
}
.product-card {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 15px;
  background-color: #fff;
  transition: 0.3s;
}
.product-card:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
}
.price {
  font-weight: bold;
  color: #009999;
}
.add-btn,
.remove-btn {
  padding: 8px 12px;
  background-color: #009999;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.add-btn:hover,
.remove-btn:hover {
  background-color: #007777;
}
.cart {
  margin-top: 40px;
  border-top: 2px solid #009999;
  padding-top: 20px;
  background-color: #f9f9f9;
  border-radius: 12px;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
}
.quantity-controls button {
  padding: 5px 10px;
  margin: 0 5px;
}
.cart-summary {
  margin-top: 20px;
  padding: 15px;
  background: #fff;
  border-radius: 10px;
  text-align: center;
}
.checkout-btn {
  margin-top: 10px;
  padding: 10px 15px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.checkout-btn:hover {
  background-color: #218838;
}
</style>
