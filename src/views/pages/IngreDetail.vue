<template>
    <div class="container">
        <div class="product">
            <div class="product-image" style="margin-right: 60px;">
                <img :src="`${domain}${formData.ingredientPicUrl}`" alt="產品圖片" style="width: 400px; height: 400px;">
            </div>
            <div class="product-details">
                <h2 style="font-weight: bold; color:  rgb(96, 85, 69);">{{ formData.ingredientName }}</h2>
                <br />
                <p class="dataInfo">每份：{{ formData.specification }} {{ formData.unit }}</p>
                <p class="dataInfo">有限期限：{{ formData.shelfLife }}</p>
                <p class="dataInfo">保存溫度：{{ formData.requiredTemperature }} 度</p>
                <p class="dataInfo">庫存量：{{ formData.stockQuantity }}</p>
                <br>
                <p class="price">NT$ {{ formData.price }}</p>

                <div class="col-3" style="display: flex; align-items: center; width: 220px;">
                    <button type="button" class="btn input-group-btn minusPlus" @click="minusOne">
                        <font-awesome-icon icon="fa-solid fa-minus" />
                    </button>

                    <input type="text" class="form-control numberInput mb-3" :value="cartQuantity" :max="formData.stockQuantity">


                    <button type="button" class="btn input-group-btn minusPlus" @click="plusOne">
                        <font-awesome-icon icon="fa-solid fa-plus" />
                    </button>
                </div>

                <div>
                    <button class="add-to-cart" @click="addCart">加入購物車</button>
                </div>
                <div>
                    <!-- <button class="add-to-like"><font-awesome-icon icon="fa-regular fa-heart"
                            style="margin-right: 5px;" />加入追蹤清單</button> -->
                </div>
            </div>
        </div>
    </div>
    <div class="partTwo">
        <div>
            <div class="ingredient-title" style="text-align: center; font-size: 22px; font-weight: bold">產品描述</div>
            <br>
            <p class="discreption">{{ formData.description }}</p>
        </div>
    </div>

    <br>
    <br>
    
    <div class="ingredient-section">
        <h4 class="ingredient-title">相關食譜</h4>
        <div class="ingredient-grid">
            <div v-for="recipe in recipes" :key="recipe.recipe.recipeId" class="ingredient-item">
                <div class="d-flex ingredient-info">
                    <span class="ingredient-name">{{ recipe.recipe.recipeName }}</span>
                </div>
                <router-link :to="{ name: 'recipeDetail', params: { id: recipe.recipe.recipeId } }">
                    <img :src="recipe.recipeImage" class="ingredient-image" />
                </router-link>
            </div>
        </div>
    </div>

    <!-- 回到最上方按鈕 -->
    <button v-if="showButton" class="scroll-to-top" @click="scrollToTop">
        <font-awesome-icon icon="fa-solid fa-caret-up" style="font-size: 35px; margin-top: 3px;" />
    </button>

</template>

<script setup>
import { ref, onMounted, onUnmounted,watch } from 'vue';
import axiosapi from '@/plugins/axios.js';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';

const domain = import.meta.env.VITE_API_URL

const route = useRoute();

const cardId = ref(route.params.id);

const recipes = ref([]); // recipe變數來存儲相關食譜


const formData = ref({
    ingredientName: '',
    category: '',
    price: 0,
    stockQuantity: 0,
    specification: 0,
    unit: '',
    shelfLife: '',
    requiredTemperature: 0.0,
    productStatus: '',
    recommend: false,
    description: ''
});

onMounted(() => {
    fetchIngredientDetails(cardId.value);

    console.log("Card ID:", cardId.value); // 確保這裡的 id 正確
    if (cardId.value) {
        fetchIngredientDetails(cardId.value);
    } else {
        console.error("Card ID is undefined");
    }

    fetchRecipes(cardId.value); // 獲取相關食譜
});


function fetchIngredientDetails(id) {
    console.log("Fetching ingredient details for ID:", id); // 檢查要獲取的 id
    Swal.fire({
        text: "Loading......",
        showConfirmButton: false,
        allowOutsideClick: false,
    });
    axiosapi.get(`/ingredient/info/${id}`).then(function (response) {
        console.log("response", response.data);
        if (response.data != null) {

            formData.value = response.data;

        } else {
            console.error('No data found');
            Swal.fire({
                text: '找不到資料',
                icon: 'warning',
                allowOutsideClick: false,
                confirmButtonText: '確認',
            });
        }
        setTimeout(function () {
            Swal.close();
        }, 500);
    }).catch(function (error) {
        console.log("callFindById error", error);
        Swal.fire({
            text: '失敗：' + error.message,
            icon: 'error',
            allowOutsideClick: false,
            confirmButtonText: '確認',
        });
    });
}


// 獲取食材相關的食譜
async function fetchRecipes(ingredientId) {
    try {
        const response = await axiosapi.get(`/recipeIngredintsAmout/commonRecipe/${ingredientId}`);
        const fetchedRecipes = response.data;

        // 為每個食譜獲取對應的圖片
        const recipesWithImages = await Promise.all(fetchedRecipes.map(async (recipe) => {
            // 使用 @RequestParam 傳遞 recipeId
            const imageResponse = await axiosapi.get(`/recipeImg`, {
                params: { recipeId: recipe.recipe.recipeId }
            });

            // 假設每個食譜只需要顯示第一張圖片
            recipe.recipeImage = domain + imageResponse.data[0].imgUrl;
            return recipe;
        }));

        recipes.value = recipesWithImages;
    } catch (error) {
        console.error('Error fetching recipe ingredients or images:', error);
    }
}

// 購物車
const cartQuantity = ref(1);

function minusOne() {
    if (cartQuantity.value > 1) {
        cartQuantity.value--;
    }
}

function plusOne() {
    console.log(formData.value.stockQuantity)
    if(cartQuantity.value>=formData.value.stockQuantity){
        return;
    }else{
        cartQuantity.value++;
    }
}

    
import useCustomerStore from '@/stores/customer.js';
const router = useRouter();
const customerStore = useCustomerStore();
async function addCart() {
// 檢查用戶是否已登入
if (!customerStore.isLoggedIn) {
    await Swal.fire({
        text: '請先登入',
        icon: 'error',
        allowOutsideClick: false,
        confirmButtonText: '確認',
    });
    return router.push("/login");
}

  // 構建購物車資料
const cartPost = {
    customerId: customerStore.customerId,
    ingredientId: cardId.value,
    quantity: cartQuantity.value,
};

try {
    // 發送 POST 請求添加商品至購物車
    const response = await axiosapi.post("/shoppingcart/addingredientquantity", cartPost);
    console.log(response)
    // 檢查回應並給予成功提示
    if (response?.data) {
        Swal.fire({
        text: '加入購物車成功',
        icon: 'success',
        allowOutsideClick: true,
        confirmButtonText: '確認',
        });
    }else if(response.data === ''){
        Swal.fire({
            text: '庫存不足，加入購物車失敗',
            icon: 'warning',
            allowOutsideClick: true,
            confirmButtonText: '確認',
        })
    }
} catch (error) {
    console.error('Error adding to cart:', error);
    Swal.fire({
        text: '加入購物車失敗',
        icon: 'error',
        allowOutsideClick: true,
        confirmButtonText: '確認',
    });
}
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

watch(() => route.params.id, (newId) => {
    fetchIngredientDetails(newId);
});

</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;

    color: rgb(121, 106, 84);
}

.container {
    display: flex;
    width: 100%;
    max-width: 2000px;
    /* 增加最大寬度 */
    margin: 0 auto;
    justify-content: center;
    /* 確保 .product 水平置中 */
    align-items: center;
    padding: 20px;
    /* 增加上下邊距，讓內容更居中 */
    height: auto;
    /* 根據內容調整高度 */
}

.partTwo {
    display: flex;
    width: 100%;
    max-width: 900px;
    /* 增加最大寬度 */
    margin: 0 auto;
    justify-content: center;
    /* 確保 .product 水平置中 */
    align-items: center;
    padding: 20px;
    /* 增加上下邊距，讓內容更居中 */
    height: auto;
    /* 根據內容調整高度 */
}

.product {
    display: flex;
    justify-content: center;
    align-items: center;
    /* 內容垂直置中 */

    padding: 40px;
    /* 增加內邊距，讓內容區域更大 */
    margin: 0 auto;
    /* 讓 .product 自動水平置中 */
    width: 100%;
    /* 讓產品區域佔滿容器 */
    max-width: 1400px;
    /* 限制產品區域最大寬度 */
}

.product-image img {
    max-width: 100%;
    border-radius: 8px;
    margin-right: 100px;
}

.product-details {
    display: flex;
    flex-direction: column;
    /* 讓內容垂直排列 */
    justify-content: center;
    /* 內容垂直置中 */
    margin-left: 30px;
}

.product-details h2 {
    font-size: 24px;
    margin-bottom: 10px;
}

.price {
    font-size: 20px;
    color: #D69105;
    margin-bottom: 10px;
}

.description {
    margin-bottom: 20px;
}

.add-to-cart {
    background-color: #D69105;
    border-color: #D69105;
    border: 1px solid #D69105;
    color: rgb(255, 253, 250);
    border-radius: 5px;
    padding: 6px 15px 6px 15px;
    cursor: pointer;
    font-size: 14px;
    width: 225px;
    text-align: center;

}

.add-to-cart:hover {
    color: #D69105;
    border-color: #D69105;
    background-color: rgb(255, 253, 250);
}

.add-to-like {
    background-color: rgb(255, 253, 250);
    color: rgb(121, 106, 84);
    border: none;
    border-radius: 1px;
    padding: 12px 15px;
    cursor: pointer;
    font-size: 13px;
    text-align: center;
    width: 225px;
}

.add-to-like:hover {
    color: #D69105;
}

.numberInput {
    background-color: rgb(255, 253, 250);
    text-align: center;
    border-color: #B37A02;
    box-shadow: none;
    border-radius: 5px;
    flex-grow: 1;
    /* 讓 input 欄位擴展填滿可用空間 */
    flex: 1 1 auto;
    /* 讓 input 根據可用空間擴展 */
    min-width: 50px;
    border-color: #B37A02;
    border-radius: 5px;
    height: 38px;
    line-height: 38px;
    /* 讓輸入框中的文字垂直置中 */
    padding: 0;
    margin-top: 15px;
    margin-left: 10px;
    margin-right: 10px;
}

.minusPlus {
    background-color: rgb(255, 253, 250);
    text-align: center;
    box-shadow: none;
    flex: 0 0 auto;
    /* 按鈕不會擴展，保持其原始大小 */
    padding: 6px 12px;
    flex-shrink: 0;
    /* 確保按鈕不會縮小 */
    align-items: center;
    /* 讓按鈕內的內容垂直置中 */
    height: 38px;
    line-height: 0;
    /* 去除文字的內部行高 */
    padding: 0;
}

.minusPlus:active {
    border-color: #B37A02;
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
    color: white;
}




/* 相關食譜的設定 */
.ingredient-section {
    margin: 20px 0;
    padding: 10px 20px;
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
    width: 1000px;
    flex-wrap: wrap;
    justify-content: left;
    gap: 20px;
    margin: 0px 290px;
    padding: 20px ;
}

.ingredient-item {
    width: 100px;
    height: 210px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-radius: 5px;
    overflow: hidden;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.ingredient-image {
    width: 100%;
    height: 140px;
    object-fit: cover;
}

.ingredient-info {
    text-align: center;
    width: 100%;
    display: flex;
    /* 使用 Flexbox */
    justify-content: space-between;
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
    margin-bottom: 4px;
    border: none;
    color: rgb(121, 106, 84);
    ;
}

.ingredient-amount {
    display: block;
    font-size: 0.9em;
    color: #666;
}

.dataInfo{
    margin-bottom: 5px;
    font-size: 17px;
    color: rgb(96, 85, 69);
}
</style>