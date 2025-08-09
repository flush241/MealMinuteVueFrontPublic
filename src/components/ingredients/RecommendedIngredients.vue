<template>

    <div class="ingredient-section">
        <div class="ingredient-grid">
            <div v-for="ingredient in displayedIngredients" :key="ingredient.id" class="ingredient-item">

                <!-- <img :src="`${domain}${ingredient.ingredientPicUrl}`" class="ingredient-image" /> -->
                <router-link :to="{ name: 'ingreDetail', params: { id: ingredient.ingredientId } }">
                        <img :src="getIngreImageUrl(ingredient.ingredientPicUrl)" class="ingredient-image" />
                    </router-link>
                <div class="d-flex ingredient-info">
                    <span class="ingredient-name">{{ ingredient.ingredientName }}</span>
                </div>
                <div class="ingredient-name" style="margin-top: 1px; ">
                    <p class="text-orange-600 font-bold">NT${{ ingredient.price }}</p>
                </div>
            </div>
        </div>
    </div>

    <div class="text-center mt-8">
        <button class="btn" style="border: none;"><RouterLink class="seeMore" to="/ingredients">查看更多</RouterLink></button>
    </div>

</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axiosapi from '@/plugins/axios.js';

const domain = import.meta.env.VITE_API_URL
const ingredients = ref([]); // 定義為數組，以儲存多個食材對象
const showAll = ref(false);

const displayedIngredients = computed(() => {
    return showAll.value ? ingredients.value : ingredients.value.slice(0, 4);
});

const fetchIngredients = async () => {
    try {
        const response = await axiosapi.get('/ingredient/info/commend');
        // console.log(response.data); // 檢查 API 返回的數據結構
        ingredients.value = response.data;
        // console.log(ingredients.value);
    } catch (error) {
        console.error('Error fetching ingredients:', error);
    }
};

const getIngreImageUrl = (imgUrl) => {
    return `${domain}${imgUrl}`; // 將基礎 URL 和圖片的相對 URL 組合
};

onMounted(fetchIngredients);


</script>

<style scoped>
/* 相關食譜的設定 */
.ingredient-section {
    margin-top: -10px;
    padding: 0 20px;
}

.ingredient-title {
    text-align: center;
    margin-bottom: 20px;
    color: #ba7e04;
    font-size: 1.5em;
    position: relative;
    font-weight: bold;
}

.ingredient-title::after {
    content: '';
    display: block;
    width: 50px;
    height: 2px;
    background-color: #D69105;
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%);
}

.ingredient-grid {
    display: flex;
    overflow-x: auto;
    /* 允許橫向滾動 */
    gap: 20px;
    /* 食材項目之間的間距 */
    padding: 15px 0;
    /* 增加上下內邊距 */
    justify-content: center;
    /* 使食材項目在容器內置中 */
    margin-bottom: 10px;
}

.ingredient-item {
    width: 200px;
    max-width: 200px;
    min-width: 200px;
    height: 240px;
    display: flex;
    flex-direction: column;
    align-items: center;
    /* background-color: #f6f1e9; */
    border-radius: 5px;
    overflow: hidden;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    margin-bottom: 30px;
}

.ingredient-image {
    width: 100%;
    height: 150px;
    object-fit: contain;
    margin-top: 10px;
}

.ingredient-info {
    text-align: center;
    width: 100%;
    display: flex;
    /* 使用 Flexbox */
    justify-content: center;
    /* 左右分布 */
    align-items: center;
    /* 垂直居中 */
    padding: 10px;
    /* 可選：為了讓內容不靠邊 */

}

.ingredient-name {
    display: block;
    font-weight: bold;
    margin-top: 6px;
    margin-bottom: 2px;
    border: none;
    color: rgb(121, 106, 84);
}

.ingredient-amount {
    display: block;
    font-size: 0.9em;
    color: #666;
}


/* 查看更多按鈕設定 */
.seeMore {
    background-color: #de9a11;
    color: white;
    font-weight: bold;
    padding: 10px 13px;
    text-decoration: none;
    border-radius: 5px;
    font-size: 17px;
}

.seeMore:hover {
    background-color: #e5af42;
    color: white;
}
</style>