import { createRouter, createWebHistory } from 'vue-router';

import Home from '@/views/Home.vue';
import NotFound from '@/views/NotFound.vue';
import Ingredients from '@/views/pages/Ingredients.vue';
import IngreCategoryPage from '@/views/pages/IngreCategoryPage.vue';
import IngreDetail from '@/views/pages/IngreDetail.vue';
import ShoppingCart from '@/views/pages/ShoppingCart.vue';
import Checkout from '@/views/pages/Checkout.vue';
import Orders from '@/views/pages/Orders.vue';
import RecipeCategory from '@/views/pages/RecipeCategory.vue';
import RecipePageByCategory from '@/views/pages/RecipePageByCategory.vue';
import AllRecipe from '@/views/pages/AllRecipe.vue';
import RecipeDetail from '@/views/pages/RecipeDetail.vue';
import Confirm from '@/views/pages/Confirm.vue';
import Login from '@/views/customers/Login.vue';
import Register from '@/views/customers/Register.vue';
import WishList from '@/views/pages/WishList.vue';
import CustomerProfile from '@/views/customers/CustomerProfile.vue';
import UpdateCustomerProfile from '@/views/customers/UpdateCustomerProfile.vue';
import CheckEmail from '@/views/customers/CheckEmail.vue';
import UpdatePassword from '@/views/customers/UpdatePassword.vue';
import ReturnOrderDetail from "@/views/pages/ReturnOrderDetail.vue";
import Refund from '@/views/pages/Refund.vue';
import DeliveryAddress from '@/views/pages/DeliveryAddress.vue';
import DeliveryDetail from '@/views/pages/DeliveryDetail.vue';

const routes = [
  { name: "home-link", path: '/', component: Home },
  { name: "404notfound-link", path: '/:pathMatch(.*)*', component: NotFound },
  { name: "ingredients", path: '/ingredients', component: Ingredients },
  { name: "ingreCategoryPage", path: '/ingredients/category/:categoryName', component: IngreCategoryPage },
  { name: "ingreDetail", path: '/ingredients/detail/:id', component: IngreDetail },
  { name: "shoppingcart", path: '/shoppingcart', component: ShoppingCart},
  { name: "login-link", path: '/login', component: Login },
  { name: "checkout", path: '/checkout/:oid', component: Checkout },
  { name: "orders", path: '/orders', component: Orders},
  { name: "recipeCategory", path: '/recipe/category', component: RecipeCategory },
  { name: "recipePageByCategory", path: '/recipe/category/recipePages/:categoryName', component: RecipePageByCategory },
  { name: "allRecipe", path: '/recipe/all', component: AllRecipe },
  { name: "confirm", path: '/confirm/:oid', component: Confirm },
  { name: "recipeDetail", path: '/recipe/detail/:id', component: RecipeDetail },
  { name: "register-link", path: '/register', component: Register},
  { name: "wishlist", path: '/wishlist', component: WishList },
  { name: "customerProfile-link", path: '/customerProfile', component: CustomerProfile},
  { name: "updateCustomerProfile-link", path: '/updateCustomerProfile/:customerId', component:UpdateCustomerProfile},
  { name: "checkEmail-link", path: '/checkEmail', component:CheckEmail},
  { name: "updatePassword-link", path: '/updatePassword/:email', component:UpdatePassword},
  { name: "returnorderdetail", path: '/return/order/detail/:customerId/:orderId', component: ReturnOrderDetail },
  { name: "deliveryAddress", path: '/deliveryaddress/:orderId', component: DeliveryAddress },
  { name: "deliveryDetail", path: '/deliverydetail/:orderId', component: DeliveryDetail },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;