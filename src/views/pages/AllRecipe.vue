<template>

    <div class="container-fluid" style="margin-top: -50px;">

        <div class="row mx-5" style="margin-bottom:  0px;">
            <div class="col-lg-3 col-md-4 mb-0 pb-0 cardMargin" v-for="item in paginatedItems" :key="item.recipeId">
                <RecipeCard :item="item" class="cardMargin card-hover" @open-detail="opendetail"></RecipeCard>
            </div>
        </div>
    </div>
    <br>
    <br>

    <!-- 分頁組件 -->
<div class="ts-pagination is-secondary">
<paginate
    v-if="totalPages > 1"
    :page-count="totalPages"
    :click-handler="handlePageClick"
    :prev-text="'&lt;'"
    :prev-class="'item'"
    :next-text="'&gt;'"
    :next-class="'item'"
    :container-class="'ts-pagination'"
    :page-class="'item'"
    :active-class="'is-active'"
    :disabled-class="'disabled'"
    :first-last-button="true"
    :first-button-text="'&lt;&lt;'"
    :last-button-text="'&gt;&gt;'"
    :first-button-class="'item is-first'"
    :last-button-class="'item is-last'"
/>  
</div>


<!-- 回到最上方按鈕 -->
<button 
            v-if="showButton" 
            class="scroll-to-top" 
            @click="scrollToTop">
            <font-awesome-icon icon="fa-solid fa-caret-up" style="font-size: 35px; margin-top: 3px;"/>
        </button>


</template>

<script setup>
import RecipeCard from '@/components/ingredients/RecipeCard.vue';

import { ref, onMounted, computed, onUnmounted} from 'vue';
import axiosapi from '@/plugins/axios.js';
// import axios from 'axios';

import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';
import Paginate from 'vuejs-paginate-next';

const router = useRouter();
const items = ref([]); // 假設你的 items 是在這裡定義的
const loading = ref(true);

const currentPage = ref(1);
    const itemsPerPage = ref(12); // 每頁顯示的項目數量
    const totalItems = ref(0);

    // 計算總頁數
    const totalPages = computed(() => {
  return Math.ceil(items.value.length / itemsPerPage.value);
});

    // 計算當前頁面應該顯示的項目
    const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return items.value.slice(start, end);
});

const handlePageClick = (pageNum) => {
  currentPage.value = pageNum;
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};


const fetchItems = async () => {

    Swal.fire({
        text: "Loading......",
        showConfirmButton: false,
        allowOutsideClick: false,
        willOpen: () => {
            Swal.showLoading(); // 顯示 loading 動畫
        }
    });

    try {
        const response = await axiosapi.get('/recipe/info')
        items.value = response.data
        loading.value = false
    } catch (error) {
        console.log(error);
        loading.value = false
    } finally {
        // 無論成功或失敗，都隱藏 loading Swal
        Swal.close();
    }
}

onMounted(fetchItems)

function opendetail(recipeId) {
    // console.log("Navigating to recipe detail with ID:", recipeId); // 檢查導航時的 recipe
    router.push(`/recipe/detail/${recipeId}`); // 使用 router.push 來導航到詳細頁面
}



// 回到上方按鈕設定
const showButton = ref(false);

// 監聽滾動事件
const handleScroll = () => {
    showButton.value = window.scrollY > 200; // 當滾動超過 200px 時顯示按鈕
};

// 平滑滾動到最上方
const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // 平滑滾動
    });
};

// 註冊和解除滾動事件
onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<style>
/* 分頁按鈕樣式 */
.ts-pagination {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  /* 改變目前頁數的顏色 */
  --accent-color: rgb(201, 195, 188); 
}


/* 回到最上面 */
.scroll-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: rgb(201, 195, 188);
    color: white;
    border: none;
    border-radius: 50%;
    padding: 10px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    transition: background-color 0.3s;
    width: 56px;
}

.scroll-to-top:hover {
    background-color: #a7a399; /* 滑鼠懸停時的顏色變化 */
    color: white;
}
</style>