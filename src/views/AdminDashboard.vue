<script>
import axios from "axios";

export default {
  name: "AdminDashboard",
  data() {
    return {
      products: [],
    };
  },
  methods: {
    // ✅ جلب التوكن من localStorage
    getAuthHeader() {
      const token = localStorage.getItem("token"); // أو حسب اسم التوكن لو مختلف
      return token ? { Authorization: `Bearer ${token}` } : {};
    },

    // ✅ تحميل المنتجات من الباك إند
    async fetchProducts() {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/products/",
          { headers: this.getAuthHeader() }
        );
        this.products = response.data;
      } catch (error) {
        console.error("❌ Failed to load products!", error);
        alert("⚠ لازم تكوني عاملة Login لو الـ API بيحتاج توكن!");
      }
    },

    // ✅ حذف المنتج من API باستخدام التوكن
    async deleteProduct(id) {
      const confirmed = confirm(
        "Are you sure you want to delete this product?"
      );
      if (!confirmed) return;

      try {
        await axios.delete(`http://127.0.0.1:8000/api/products/delete/${id}/`, {
          headers: this.getAuthHeader(),
        });

        this.products = this.products.filter((product) => product.id !== id);
        alert("✅ Product deleted successfully!");
      } catch (error) {
        console.error("❌ Failed to delete product!", error);
        alert("⚠ الحذف فشل! ممكن يكون بسبب التوكن أو الصلاحيات.");
      }
    },
  },
  mounted() {
    this.fetchProducts();
  },
};
</script>
