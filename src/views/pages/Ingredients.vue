<template>
    <div class="container-fluid" style="margin-top: -50px;">






        <div class="row mx-5" style="margin-bottom:  0px;">
            <div class="col-lg-3 col-md-4 mb-0 pb-0 cardMargin " v-for="item in paginatedItems"
                :key="item.ingredientId">
                <IngreCards :item="item" class="cardMargin  card-hover" @open-detail="opendetail"></IngreCards>
            </div>
        </div>
        <br>
        <br>

        <!-- 分頁組件 -->
        <div class="ts-pagination is-secondary">
            <paginate v-if="totalPages > 1" :page-count="totalPages" :click-handler="handlePageClick"
                :prev-text="'&lt;'" :prev-class="'item'" :next-text="'&gt;'" :next-class="'item'"
                :container-class="'ts-pagination'" :page-class="'item'" :active-class="'is-active'"
                :disabled-class="'disabled'" :first-last-button="true" :first-button-text="'&lt;&lt;'"
                :last-button-text="'&gt;&gt;'" :first-button-class="'item is-first'"
                :last-button-class="'item is-last'" />
        </div>

        <!-- 回到最上方按鈕 -->
        <button v-if="showButton" class="scroll-to-top" @click="scrollToTop">
            <font-awesome-icon icon="fa-solid fa-caret-up" style="font-size: 35px; margin-top: 3px;" />
        </button>

    </div>

</template>

<script setup>
import IngreCards from '@/components/ingredients/IngreCards.vue';
import { ref, onMounted, onUnmounted, computed } from 'vue';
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
        const response = await axiosapi.get('/ingredient/info')
        // 過濾庫存不為 0 且刪除狀態不為 0 的資料
        items.value = response.data.filter(item => item.stockQuantity > 0 && item.deleteStatus !== 0);
        loading.value = false
    } catch (error) {
        console.log(error);
        loading.value = false
    } finally {
        // 無論成功或失敗，都隱藏 loading Swal
        Swal.close();
    }
}

const handlePageClick = (pageNum) => {
    currentPage.value = pageNum;
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

onMounted(fetchItems)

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
    margin: 0;
    /* 调整为你想要的值 */
}

.card-hover {
    transition: transform 0.5s ease;
    /* 設定過渡效果 */
}

.card-hover:hover {
    transform: scale(1.06);
    /* 懸停時放大 5% */
}

/* 當滑鼠移出時會自動縮小到原來的大小 */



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


/* 分頁按鈕樣式 */
.ts-pagination {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    /* 改變目前頁數的顏色 */
    --accent-color: rgb(201, 195, 188);
}
</style>