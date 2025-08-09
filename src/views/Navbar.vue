<template>

<!-- 有些樣式設定有引用 headers.css -->

  <svg xmlns="http://www.w3.org/2000/svg" class="d-none">
    <symbol id="aperture" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
      stroke-width="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83m13.79-4l-5.74 9.94" />
    </symbol>
    <symbol id="cart" viewBox="0 0 16 16">
      <path
        d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l.84 4.479 9.144-.459L13.89 4H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
    </symbol>
    <symbol id="chevron-right" viewBox="0 0 16 16">
      <path fill-rule="evenodd"
        d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
    </symbol>
  </svg>

  <!-- navbar 設定 -->
  <nav class="navbar navbar-expand-md sticky-top border-bottom custom-nav-bg py-3">
  <div class="container-fluid px-md-4 px-lg-5">
    <a class="navbar-brand d-md-none" href="/">
      <img src="../assets/images/logo.png" alt="Your Image" width="55" height="35">
      <span class="brand-name">MealMinute</span>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvas" aria-controls="offcanvas" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvas" aria-labelledby="offcanvasLabel">
      <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="offcanvasLabel">Aperture</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>

      <div class="offcanvas-body">
        <div class="d-flex align-items-center justify-content-between w-100">

          <!-- Logo & 名稱 -->
          <a class="navbar-brand me-0 pe-3 ps-md-2 ps-lg-3" href="/">
            <img src="../assets/images/logo.png" alt="Your Image" width="55" height="35">
            <span class="brand-name">MealMinute</span>
          </a>
          
          <!-- 主導覽列的超連結 -->
          <ul class="navbar-nav flex-grow-1 justify-content-center">

            <li class="nav-item dropdown ingreNav">
  <RouterLink class="nav-link px-3 ingreNav" to="/ingredients">
    食材專區 <font-awesome-icon icon="fa-solid fa-chevron-down"  class="ms-1 fa-xs" />
  </RouterLink>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" @click="navigateToCategory('乳製品')">乳製品</a></li>
    <li><a class="dropdown-item" @click="navigateToCategory('蔬菜')">蔬菜</a></li>
    <li><a class="dropdown-item" @click="navigateToCategory('水果')">水果</a></li>
    <li><a class="dropdown-item" @click="navigateToCategory('肉品')">肉品</a></li>
    <li><a class="dropdown-item" @click="navigateToCategory('其它')">其它</a></li>
  </ul>
</li>

            <li class="nav-item"><RouterLink class="nav-link px-3 ingreNav" to="/recipe/category">
    食譜專區
  </RouterLink></li>

            <li class="nav-item"><a class="nav-link px-3" href="#">聯絡我們</a></li>

            <li class="nav-item"><a class="nav-link px-3" href="#">Q & A</a></li>

          </ul>
          
          <!-- Font Awesome 圖示的超連結 -->
          <ul class="navbar-nav ms-auto pe-md-2 pe-lg-3">

            <!-- user圖示 -->
            <li class="nav-item" v-if="!customerStore.isLoggedIn">
              <RouterLink class="nav-link px-3" to="/login"><font-awesome-icon icon="fa-solid fa-user" style="font-size: 18px;" /></RouterLink>
            </li>
            <li class="nav-item" v-else>
              <RouterLink class="nav-link px-3" to="/customerProfile"><font-awesome-icon icon="fa-solid fa-user" style="font-size: 18px;" /></RouterLink>
            </li>

            <!-- 購物車 -->
            <li class="nav-item dropdown" data-bs-toggle="dropdown" aria-expanded="false" @click="toShoppingCart">
              <RouterLink to="/shoppingcart" class="nav-link px-3" @mouseenter="callShoppingcart">
              <font-awesome-icon icon="fa-solid fa-bag-shopping" style="font-size: 19px;" />
              </RouterLink>
              <ul class="dropdown-menu" style="width: 300px;">
                <li class="dropdown-item" v-for="cart in carts" :key="cart.ingredientId">
                  <div class="row" @click="cartIngredientDetail(cart.ingredientId, $event)">
                    <div class="col">
                      <img :src="`${domain}${cart.ingredientPic}`" alt="產品圖片" style="width: 40px; height: 40px;">
                    </div>
                    <div class="col">
                      {{ cart.ingredientName }}
                    </div>
                    <div class="col">
                      ${{ cart.ingredientPrice }}
                    </div>
                  </div>
                </li>
              </ul>
            </li>

            <!-- 訂單 -->
            <li class="nav-item">
              <RouterLink to="/orders" class="nav-link px-3">
              <font-awesome-icon icon="fa-solid fa-table-list" style="font-size: 19px;" />
              </RouterLink>
            </li>

            <!-- 收藏 -->
            <li class="nav-item" @click="toWishList"><RouterLink class="nav-link px-3" to="/wishlist">
              <font-awesome-icon icon="fa-solid fa-heart" style="font-size: 19px;" />
            </RouterLink></li>

            
            <!-- 登出 (僅在登入後顯示) -->
            <li class="nav-item" v-if="customerStore.isLoggedIn">
              <a class="nav-link px-3" href="#" @click="logout">
                <font-awesome-icon icon="fa-solid fa-sign-out-alt" style="font-size: 19px;" />
              </a>
            </li>
            
            <!-- 後台 (跳轉到後台的超連結，要再設定 v-show)
            <li class="nav-item"><a class="nav-link px-3" href="/dashboard/home">
              <font-awesome-icon icon="fa-solid fa-desktop" style="font-size: 19px;" />
            </a></li> -->

          </ul>
        </div>
      </div>
    </div>
  </div>
</nav>



</template>

<script setup>
import '@/assets/css/headers.css';
import { useRouter,RouterLink } from 'vue-router';
import useCustomerStore from '@/stores/customer.js';
import axiosapi from '@/plugins/axios.js';
import { ref } from 'vue';
import axios from 'axios';

const customerStore = useCustomerStore();
const router = useRouter();
const domain = import.meta.env.VITE_API_URL
const carts = ref([]);

const navigateToCategory = (category) => {
  // 透過 router 進行頁面導航，帶上類別名稱作為路徑參數
  router.push({ name: 'ingreCategoryPage', params: { categoryName: category } });
};

// 購物車顯示
async function callShoppingcart() {
  // 使用者未登入的話customerStore.isLoggedIn預設false
  if (!customerStore.isLoggedIn) {
    return;
  }

  try {
    const response = await axiosapi.get("/shoppingcart/find", {
      params: { customerId: customerStore.customerId },
    });
    carts.value = response.data.list;
  } catch (error) {
    console.error('Failed to fetch shopping cart:', error);
  }
}


function cartIngredientDetail(id){
  event.stopPropagation();  // 阻止事件冒泡
  router.push(`/ingredients/detail/${id}`);
}

function toShoppingCart(){
  if(customerStore.isLoggedIn == false){
    router.push("/login")
  }else{
    window.location.href="/shoppingcart";
  }
}

// 收藏清單顯示
function toWishList() {
  if(customerStore.isLoggedIn == false){
    router.push("/login")
  }else{
    window.location.href="/wishlist";
  }
}

function logout(){
  axios.defaults.headers.authorization = '';
  customerStore.setToken('');
  customerStore.setEmail('');
  customerStore.setPassword('');
  customerStore.setCustomerId('');
  customerStore.setCustomerName('');
  customerStore.setLoggedin(false);
  router.push({ path: "/" });
}
</script>

<style>
.bd-placeholder-img {
  font-size: 1.125rem;
  text-anchor: middle;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

@media (min-width: 768px) {
  .bd-placeholder-img-lg {
    font-size: 3.5rem;
  }
}

.b-example-divider {
  width: 100%;
  height: 3rem;
  background-color: rgba(0, 0, 0, .1);
  border: solid rgba(0, 0, 0, .15);
  border-width: 1px 0;
  box-shadow: inset 0 .5em 1.5em rgba(0, 0, 0, .1), inset 0 .125em .5em rgba(0, 0, 0, .15);
}

.b-example-vr {
  flex-shrink: 0;
  width: 1.5rem;
  height: 100vh;
}

.bi {
  vertical-align: -.125em;
  fill: currentColor;
}

.nav-scroller {
  position: relative;
  z-index: 2;
  height: 2.75rem;
  overflow-y: hidden;
}

.nav-scroller .nav {
  display: flex;
  flex-wrap: nowrap;
  padding-bottom: 1rem;
  margin-top: -1px;
  overflow-x: auto;
  text-align: center;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
}



.bd-mode-toggle {
  z-index: 1500;
}

.bd-mode-toggle .dropdown-menu .active .bi {
  display: block !important;
}


/* 食材的下拉式選單 */

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-menu {

  display: none;
  position: absolute;
  background-color: rgb(246, 246, 246);
  min-width: 160px;
  /* box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2); */
  z-index: 5;

  opacity: 0;
  visibility: hidden;
  transition: 0.2s;

  top: 100%;
  left: 15px;

  border-radius: 0%;
  border: none;
}

.dropdown:hover .dropdown-menu {
  display: block;
  opacity: 1;
  visibility: visible;
}

.dropdown-item {
  color: rgb(121, 106, 84);
  font-weight: 900;
  padding: 12px 16px;
  text-decoration: none;
  font-size: 16px;
  display: block;

  cursor: pointer;
}

.dropdown-item:hover {  
  color: #D69105;
}

.nav-link:hover {
  color: #D69105;
}

</style>