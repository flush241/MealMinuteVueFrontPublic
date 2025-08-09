<template>

    <div class="ingredient-section">
        <div class="ingredient-section">
        <div class="ingredient-grid">
            <div v-for="recipe in recipes" :key="recipe.recipeId" class="ingredient-item">
                <div class="d-flex ingredient-info">
                    <span class="ingredient-name">{{ recipe.recipeName }}</span>
                </div>
                <router-link :to="{ name: 'recipeDetail', params: { id: recipe.recipeId } }">
                    <img :src="recipe.recipeImage" class="ingredient-image" />
                </router-link>
            </div>
        </div>
    </div>
    </div>

    <div class="text-center mt-8">
        <button class="btn" style="border: none;"><RouterLink class="seeMore" to="/recipe/category">查看更多</RouterLink></button>
    </div>

</template>

<script setup>
import { ref, onMounted } from 'vue';
import axiosapi from '@/plugins/axios.js';
import Swal from 'sweetalert2';
import { useRoute } from 'vue-router';
import defaultImage from '@/assets/images/noimage.png';

const domain = import.meta.env.VITE_API_URL

const route = useRoute();

const fetchedRecipes = ref([]); // recipe變數來存儲相關食譜
const recipes = ref([]); // recipe變數來存儲相關食譜


// 獲取食材相關的食譜
async function fetchRecipes() {
    try {
        const response = await axiosapi.get('recipe/info/latest');
        console.log('Fetched response data:', response.data); // 新增這一行
        fetchedRecipes.value = Array.isArray(response.data) ? response.data : [];
        console.log('Fetched recipes:', fetchedRecipes.value); // 新增這一行
        // 為每個食譜獲取對應的圖片
        const recipesWithImages = await Promise.all(fetchedRecipes.value.map(async (recipe) => {
            // 使用 @RequestParam 傳遞 recipeId
            const imageResponse = await axiosapi.get(`/recipeImg`, {
                params: { recipeId: recipe.recipeId }
            });
            // 假設每個食譜只需要顯示第一張圖片
             // 檢查是否有圖片返回
             if (Array.isArray(imageResponse.data) && imageResponse.data.length > 0) {
                    // 設置圖片URL
                    recipe.recipeImage = domain + imageResponse.data[0].imgUrl;
                } else {
                    // 沒有圖片時設置一個默認圖片
                    recipe.recipeImage = defaultImage;
                }
                return recipe;
        }));

        recipes.value = recipesWithImages;
    } catch (error) {
        console.error('Error fetching recipe ingredients or images:', error);
    }
}


onMounted(fetchRecipes);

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