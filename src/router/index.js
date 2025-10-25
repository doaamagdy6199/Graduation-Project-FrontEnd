import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ProductList from "@/views/ProductList.vue";
import AddProduct from "@/views/AddProduct.vue";
import EditProduct from "@/views/EditProduct.vue";
import LoginView from "@/views/LoginView.vue";
import CheckoutForm from "@/views/CheckoutForm.vue";
import RegisterView from "../views/RegisterView.vue";
import ProfileView from "../views/ProfileView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  { path: "/register", name: "register", component: RegisterView },
  {
    path: "/profile",
    name: "profile",
    component: ProfileView,
    meta: { requiresAuth: true }, // ✅ صفحة Profile محمية
  },
  {
    path: "/productlist",
    name: "ProductList",
    component: ProductList,
  },
  {
    path: "/productdetails/:id",
    name: "ProductDetails",
    component: () => import("@/views/ProductDetails.vue"),
  },
  {
    path: "/addproduct",
    name: "AddProduct",
    component: AddProduct,
    meta: { requiresAuth: true }, // ✅ محمية
  },
  {
    path: "/editproduct/:id",
    name: "EditProduct",
    component: EditProduct,
    meta: { requiresAuth: true }, // ✅ محمية
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
  },
  {
    path: "/admin",
    name: "admin",
    component: () => import("@/views/AdminDashboard.vue"),
    meta: { requiresAuth: true }, // ✅ محمية
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    path: "/checkout",
    name: "CheckoutForm",
    component: CheckoutForm,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ✅ Global Navigation Guard
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem("access"); // ✅ التصحيح هنا
  if (to.meta.requiresAuth && !isLoggedIn) {
    alert("⚠️ You must log in first");
    return next("/login");
  }
  next();
});

export default router;
