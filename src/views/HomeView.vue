<template>
  <div>
    <!-- <MyNavbar></MyNavbar> -->

    <section class="hero">
      <h1>Welcome to Our Store 🛒</h1>
      <p>Find your favorite products here!</p>
      <div class="hero-buttons">
        <router-link to="/productlist" class="btn"> View Products </router-link>
      </div>
    </section>

    <section class="latest-products">
      <h2>🆕 Latest Products</h2>
      <div class="product-grid">
        <div class="product-card" v-for="p in products" :key="p.id">
          <img :src="p.image" alt="product" />
          <h3>{{ p.name }}</h3>
          <p class="price">{{ p.price }}</p>
          <router-link :to="`/productdetails/${p.id - 1}`" class="view-btn">
            👁️ View Product
          </router-link>
        </div>
      </div>
    </section>

    <section class="about">
      <h2>About Us</h2>
      <p>
        We are a small online store dedicated to bringing you the best products
        at affordable prices. Enjoy your shopping experience with us!
      </p>
    </section>

    <footer class="footer">
      <p>© 2025 My Store | All Rights Reserved.</p>
      <div class="social-links">
        <a href="#">Facebook</a> | <a href="#">Instagram</a> |
        <a href="#">Twitter</a>
      </div>
    </footer>
  </div>
</template>

<script>
// import MyNavbar from "@/components/MyNavbar.vue";

export default {
  name: "HomeView",
  // components: { MyNavbar },
  data() {
    return {
      products: [
        {
          id: 1,
          name: "Wireless Headphones",
          price: "$45",
          image: require("@/assets/images/image9.png"),
        },
        {
          id: 2,
          name: "Smart Watch",
          price: "$60",
          image: require("@/assets/images/image8.png"),
        },
        {
          id: 3,
          name: "Gaming Mouse",
          price: "$25",
          image: require("@/assets/images/image10.png"),
        },
      ],
    };
  },
};
</script>

<style scoped>
.hero {
  text-align: center;
  background: linear-gradient(to right, #009999, #00cccc);
  color: white;
  padding: 80px 20px;
  border-radius: 0 0 40px 40px;
}
.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}
.hero p {
  font-size: 1.2rem;
  margin-bottom: 20px;
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}
.btn {
  background: white;
  color: #009999;
  margin: 10px;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn:hover {
  background: #007777;
  color: white;
  transform: translateY(-2px);
}

.latest-products {
  text-align: center;
  margin: 50px 0;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 20px;
}
.product-card {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 15px;
  transition: 0.3s;
}
.product-card:hover {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transform: scale(1.02);
}
.product-card img {
  width: 100%;
  border-radius: 12px;
  height: 250px;
  object-fit: cover;
}
.price {
  color: #009999;
  font-weight: bold;
}
.view-btn {
  display: inline-block;
  margin-top: 10px;
  background-color: #009999;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  text-decoration: none;
}
.view-btn:hover {
  background-color: #007777;
}

.about {
  background: #f8f9f9;
  padding: 50px 20px;
  text-align: center;
}
.about h2 {
  margin-bottom: 15px;
}

.footer {
  background: #009999;
  color: white;
  text-align: center;
  padding: 20px;
  border-radius: 20px 20px 0 0;
}
.footer .social-links a {
  color: white;
  text-decoration: none;
  margin: 0 5px;
}
.footer .social-links a:hover {
  text-decoration: underline;
}
</style>
