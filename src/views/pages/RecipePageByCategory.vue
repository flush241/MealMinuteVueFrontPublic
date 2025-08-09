<template>

    <div class="container-fluid" style="margin-top: -50px;">

        <div class="row mx-5" style="margin-bottom:  0px;">
            <div class="col-lg-3 col-md-4 mb-0 pb-0 cardMargin" v-for="item in items" :key="item.ingredientId">
                <RecipeCard :item="item" class="cardMargin card-hover" @open-detail="opendetail"></RecipeCard>
            </div>
        </div>
    </div>

</template>

<script setup>
import RecipeCard from '@/components/ingredients/RecipeCard.vue';
import { ref, onMounted } from 'vue';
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
        const response = await axiosapi.get('recipe/info/category', {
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

function opendetail(recipeId) {
    // console.log("Navigating to recipe detail with ID:", recipeId); // 檢查導航時的 recipeId
    router.push(`/recipe/detail/${recipeId}`); // 使用 router.push 來導航到詳細頁面
}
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

</style>