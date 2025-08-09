<template>
    <div class="container-fluid" style="margin-top: -50px;">

        <div class="row mx-5" style="margin-bottom:  0px;">
            <div class="col-lg-3 col-md-4 mb-0 pb-0 cardMargin" v-for="item in items" :key="item.ingredientId">
                <IngreCards :item="item" class="cardMargin card-hover" @open-detail="opendetail"></IngreCards>
            </div>
        </div>

        <!-- 回到最上方按鈕 -->
        <button v-if="showButton" class="scroll-to-top" @click="scrollToTop">
            <font-awesome-icon icon="fa-solid fa-caret-up" style="font-size: 35px; margin-top: 3px;" />
        </button>


    </div>

</template>

<script setup>
import IngreCards from '@/components/ingredients/IngreCards.vue';
import { ref, onMounted,onUnmounted, watch } from 'vue';
import axiosapi from '@/plugins/axios.js';

// import axios from 'axios';

import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';

const route = useRoute(); // 獲取路由參數
const router = useRouter();
const items = ref([]); // 假設你的 items 是在這裡定義的
const loading = ref(true)


const fetchItems = async (category) => {

    Swal.fire({
        text: "Loading......",
        showConfirmButton: false,
        allowOutsideClick: false,
        willOpen: () => {
            Swal.showLoading(); // 顯示 loading 動畫
        }
    });

    try {
        // 使用 category 參數來獲取食材
        const response = await axiosapi.get('/ingredient/info/category', {
            params: { category } // 將 category 參數傳遞給請求
        });
        items.value = response.data; // 將響應資料賦值給 items
        loading.value = false;
    } catch (error) {
        console.log(error);
        loading.value = false;
    } finally {
        // 無論成功或失敗，都隱藏 loading Swal
        Swal.close();
    }
}

onMounted(() => {
    const category = route.params.categoryName; // 從路由參數中獲取分類名稱
    fetchItems(category); // 根據分類名稱獲取產品
});

// 監聽路由參數的變化
// 監聽對象為route.params.categoryName
watch(() => route.params.categoryName, (newCategory) => {
    fetchItems(newCategory);
});

function opendetail(ingredientId) {
    console.log("Navigating to ingredient detail with ID:", ingredientId); // 檢查導航時的 ingredientId
    router.push(`/ingredients/detail/${ingredientId}`); // 使用 router.push 來導航到詳細頁面
}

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


<style scoped>
.ingrebutton {
    color: rgb(76, 64, 54);
    font-weight: bold;
    font-size: 16px;
    background-color: #e1d8b8;
    border: none;
    border-radius: 8%;
    padding: 6px 10px 6px 10px;
    margin-right: 20px;
}

.abutton {
    color: rgb(76, 64, 54);
    font-weight: bold;
    font-size: 16px;
    background-color: #e1d8b8;
    border: none;
    border-radius: 8%;
    padding: 6px 10px 6px 10px;
    margin-right: 20px;
    text-decoration: none;
}

.category {
    margin-top: 0px;
    /* 可以根據需要調整 */
    margin-bottom: 10px;
    /* 可以根據需要調整 */
    text-align: center;
    /* 將項目置中 */
    background-color: rgb(246, 246, 246);
    position: fixed;
    z-index: 1000;
}

.navbar-nav .nav-item {
    margin: 0 15px;
    /* 導覽項目之間的間距 */
}

li {
    margin-bottom: 0px;
}

.cardMargin {
    margin-bottom: 200px;
    /* 调整为你想要的值 */
}

.card-hover {
    transition: transform 0.3s ease;
    /* 設定過渡效果 */
}

.card-hover:hover {
    transform: scale(1.06);
    /* 懸停時放大 5% */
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
    background-color: #a7a399;
    /* 滑鼠懸停時的顏色變化 */
}
</style>
