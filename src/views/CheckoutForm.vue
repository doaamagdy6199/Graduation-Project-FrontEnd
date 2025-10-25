<template>
  <div class="checkout-container">
    <h2>🧾 Confirm Your Order</h2>

    <form @submit.prevent="submitOrder">
      <div>
        <label>Full Name:</label>
        <input type="text" v-model="name" placeholder="Enter your name" />
      </div>

      <div>
        <label>Phone Number:</label>
        <input type="text" v-model="phone" placeholder="Enter your phone" />
      </div>

      <div>
        <label>Address:</label>
        <textarea v-model="address" placeholder="Enter your address"></textarea>
      </div>

      <button type="submit">✅ Confirm Order</button>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "CheckoutForm",
  data() {
    return {
      name: "",
      phone: "",
      address: "",
      cart: JSON.parse(localStorage.getItem("cart")) || [],
    };
  },
  methods: {
    async submitOrder() {
      // ✅ Validate input
      if (!this.name || !this.phone || !this.address) {
        alert("⚠️ Please fill in all fields!");
        return;
      }
      if (this.cart.length === 0) {
        alert("🛒 Your cart is empty!");
        return;
      }

      try {
        const token = localStorage.getItem("token"); // ✅ Token if logged in

        const orderData = {
          customer_name: this.name, // ✅ match backend
          phone: this.phone,
          address: this.address,
          products: this.cart.map((item) => ({
            id: item.id, // ✅ لازم ID المنتج
            quantity: item.quantity,
            price: item.price, // ✅ الكمية
          })), // ✅ products & quantities
        };

        // ✅ POST Order to backend
        await axios.post("http://127.0.0.1:8000/api/orders/", orderData, {
          headers: {
            Authorization: token ? `Bearer ${token}` : "", // ✅ include token if available
          },
        });

        alert("✅ Order placed successfully!");
        localStorage.removeItem("cart"); // ✅ Clear cart
        this.$router.push("/"); // ✅ Redirect home
      } catch (error) {
        console.error(error.response?.data || error);
        alert("❌ Failed to place the order!");
      }
    },
  },
};
</script>

<style scoped>
.checkout-container {
  max-width: 450px;
  margin: 60px auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
}
.checkout-container h2 {
  text-align: center;
  margin-bottom: 20px;
}
form div {
  margin-bottom: 15px;
}
label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
input,
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
button {
  width: 100%;
  padding: 12px;
  border: none;
  background-color: #28a745;
  color: white;
  font-size: 16px;
  border-radius: 5px;
  cursor: pointer;
}
button:hover {
  background-color: #218838;
}
</style>
