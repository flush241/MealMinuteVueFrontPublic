<template>

    <!-- <div v-if="recipe" class="recipe-detail"> -->
    <div class="container">
        <br>
        <br>
        <div class="d-flex justify-content-between">

            <div v-if="recipeImages.length" class="image-carousel">
                <div class="carousel-container">
                    <transition-group name="fade">
                        <img v-for="(image, index) in recipeImages" :key="image.recipeImgId"
                            :src="getFullImageUrl(image.imgUrl)" :alt="recipe.recipeName"
                            v-show="index === currentImageIndex" class="carousel-image">
                    </transition-group>
                    <button @click="prevImage" class="carousel-button prev">
                        <font-awesome-icon icon="fa-solid fa-chevron-left" />
                    </button>
                    <button @click="nextImage" class="carousel-button next">
                        <font-awesome-icon icon="fa-solid fa-chevron-right" />
                    </button>
                </div>
                <div class="image-indicators">
                    <span v-for="(image, index) in recipeImages" :key="image.id"
                        :class="{ active: index === currentImageIndex }" @click="setImage(index)">
                    </span>
                </div>
            </div>

            <div class="text-content">
                <div>
                    <h1 style="font-weight: bold;">{{ recipe.recipeName }}</h1>
                    <br>
                    <h4><font-awesome-icon icon="fa-solid fa-bookmark" style="padding-bottom: 1px;"/> 分類：{{ recipe.category }}</h4>
                    <br>
                    <h6><font-awesome-icon icon="fa-solid fa-calendar-days" /> 創建時間：{{ recipe.createTime }}</h6>
                </div>
                <div style="margin-top: 260px;">
                    <button class="add-to-cart" @click="addRecipeToCart(recipe.recipeId)">打包食材加入購物車</button>
                </div>
                <div>
                    <button class="add-to-like" @click="addToWishList(recipe.recipeId)"
                        :style="{ color: isWished ? '#D69105' : 'rgb(121, 106, 84)', fontWeight: isWished ? 'bold' : 'normal'}"><font-awesome-icon
                            :icon="isWished ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"
                            :style="{ color: isWished ? '#D69105' : 'rgb(121, 106, 84)', marginRight: '7px' }" />加入追蹤清單</button>
                </div>
            </div>
        </div>

        <br>



        <br>
        <h4 class="ingredient-title" style="margin-bottom: 40px;">食譜描述</h4>
        <div class="recipe-info">
            <!-- 食譜描述 -->
            <p style="color: rgb(121, 106, 84); font-size: 18px;" v-html="recipe.recipeDescription"></p>
        </div>

        <br>
        <br>

        <div class="ingredient-section">
            <h4 class="ingredient-title">相關食材</h4>
            <div class="ingredient-grid">
                <div v-for="ingredient in recipeIngredients" :key="ingredient.ingredient.ingredientId"
                    class="ingredient-item">
                    <router-link :to="{ name: 'ingreDetail', params: { id: ingredient.ingredient.ingredientId } }">
                <img :src="getIngreImageUrl(ingredient.ingredient.ingredientPicUrl)"
                     :alt="ingredient.ingredient.ingredientName"
                     class="ingredient-image" />
            </router-link>
            <div class="d-flex ingredient-info">
    <span class="ingredient-name">{{ ingredient.ingredient.ingredientName }}</span>
    <button style="color: #ba7e04;" @click="addCart(ingredient.ingredient.ingredientId,ingredient.ingredientVolume)"><font-awesome-icon icon="fa-solid fa-bag-shopping" /></button>
</div>
                </div>
            </div>
        </div>

<!-- 回到最上方按鈕 -->
<button 
            v-if="showButton" 
            class="scroll-to-top" 
            @click="scrollToTop">
            <font-awesome-icon icon="fa-solid fa-caret-up" style="font-size: 35px; margin-top: 3px;"/>
        </button>

    </div>


</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue';
import axiosapi from '@/plugins/axios.js';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
import useCustomerStore from '@/stores/customer.js';
import Swal from 'sweetalert2';

const domain = import.meta.env.VITE_API_URL
const currentImageIndex = ref(0);
const customerStore = useCustomerStore();
const isWished = ref(false); // 用於跟踪按鈕狀態
const router = useRouter();

const recipe = ref({
    recipeName: '',
    category: '',
    recipeDescription: '',
    createTime: ''
});

const recipeImages = ref([]);
const recipeIngredients = ref([]); // recipeIngredients變數來存儲食材
const route = useRoute();

// 找到食譜詳細資訊
async function fetchRecipeInfo(recipeId) {
    try {
        const response = await axiosapi.get(`/recipe/info/${recipeId}`);
        recipe.value = response.data;
    } catch (error) {
        console.error('Error fetching recipe info:', error);
    }
}

// 找到此食譜的所有圖片
async function fetchRecipeImages(recipeId) {
    try {
        const response = await axiosapi.get('/recipeImg', {
            params: { recipeId: recipeId }
        });
        recipeImages.value = response.data;
    } catch (error) {
        console.error('Error fetching recipe images:', error);
    }
}

// 獲取食譜所需的食材
async function fetchRecipeIngredients(recipeId) {
    try {
        const response = await axiosapi.get(`/recipeIngredintsAmout/${recipeId}`);
        recipeIngredients.value = response.data;
    } catch (error) {
        console.error('Error fetching recipe ingredients:', error);
    }
}

const getIngreImageUrl = (imgUrl) => {
    return `${domain}${imgUrl}`; // 將基礎 URL 和圖片的相對 URL 組合
};

onMounted(() => {
    const recipeId = route.params.id; // 從路由中獲取 recipeId
    fetchRecipeInfo(recipeId);
    fetchRecipeImages(recipeId);
    fetchRecipeIngredients(recipeId); // 獲取食材
    checkIfWished(recipeId);
});


// 食譜圖片的輪播圖
const nextImage = () => {
    currentImageIndex.value = (currentImageIndex.value + 1) % recipeImages.value.length;
};

const prevImage = () => {
    currentImageIndex.value = (currentImageIndex.value - 1 + recipeImages.value.length) % recipeImages.value.length;
};

const setImage = (index) => {
    currentImageIndex.value = index;
};

const getFullImageUrl = (imgUrl) => {
    return `${domain}${imgUrl}`;
};


// 收藏清單
function addToWishList(id) {
    let addRecipe = {
        customerId: customerStore.customerId,
        recipeId: id
    };
    axiosapi.post("/wishList", addRecipe).then(function (response) {
        if ((response.data) === "已加入收藏") {
            // 更新按鈕的狀態
            isWished.value = true; // 使用 .value 訪問 ref 變數的值
            Swal.fire({
                text: "加入收藏",
                icon: 'success',
                allowOutsideClick: false,
                confirmButtonText: '確認',
                confirmButtonColor: "#a5957e"
            });
        } else {
            Swal.fire({
                text: "已在收藏清單中",
                icon: 'warning',
                allowOutsideClick: false,
                confirmButtonText: '確認',
                confirmButtonColor: "#a5957e"
            });
        }
        console.log(response)
    }).catch(function (error) {
        console.log(error);
        Swal.fire({
            text: '請先登入' ,
            icon: 'error',
            allowOutsideClick: false,
            confirmButtonText: '確認',
            confirmButtonColor: "#a5957e"
        });
    });
}



async function checkIfWished(recipeId) {
  try {
    const response = await axiosapi.get("/wishList/exist", {
      params: {
        customerId: customerStore.customerId,
        recipeId: recipeId
      }
    });
    isWished.value = response.data === "食譜有在收藏中";
    // console.log('Wish status:', isWished.value); // 用於調試
  } catch (error) {
    console.error('Error checking wish status:', error);
  }
}

    watch(() => recipe.recipeId, async (newId) => {
  if (newId) {
    await checkIfWished(newId);
  }
});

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

function addRecipeToCart(id){
    if (!customerStore.isLoggedIn) {
    Swal.fire({
        text: '請先登入',
        icon: 'error',
        allowOutsideClick: false,
        confirmButtonText: '確認',
    });
    return router.push("/login");
    }
    let request = {
        customerId:customerStore.customerId,
        recipeId:id
    }
    axiosapi.post("/shoppingcart/addrecipe",request).then(function(response){
        console.log(response)
        if(response.data === "新增成功"){
            Swal.fire({
                text:response.data,
                icon:'success',
                allowOutsideClick:true,
                confirmButtonText:"確認"
            })
        }else if(response.data === "所需食材庫存不足，新增失敗" || response.data === ''){
            Swal.fire({
                text:'相關食材庫存不足',
                icon:'warning',
                allowOutsideClick:true,
                confirmButtonText:"確認"
            })
        }
    }).catch(function(error){
        console.error(error);
        Swal.fire({
            text:'網路錯誤',
            icon:'warning',
            allowOutsideClick:true,
            confirmButtonText:"確認"
        })
    })
}

function addCart(id,quantity){
    if (!customerStore.isLoggedIn) {
    Swal.fire({
        text: '請先登入',
        icon: 'error',
        allowOutsideClick: false,
        confirmButtonText: '確認',
    });
    return router.push("/login");
    }
    let request = {
        customerId:customerStore.customerId,
        ingredientId:id,
        quantity:quantity
    }
    axiosapi.post("/shoppingcart/addingredientquantity",request).then(function(response){
        console.log(response);
        if(response.data != ''){
            Swal.fire({
            text:'新增至購物車成功',
            icon:'success',
            allowOutsideClick:true,
            // confirmButtonText:"確認"
            })
        } else {
            Swal.fire({
            text:'相關食材庫存不足',
            icon:'warning',
            allowOutsideClick:true,
            confirmButtonText:"確認"
        })
        }
    }).catch(
        (error)=>{
            console.log(error);
        }
        // Swal.fire({
        //     text:'新增至購物車失敗',
        //     icon:'warning',
        //     allowOutsideClick:true,
        //     confirmButtonText:"確認"
        // })
    )
}
</script>

<style scoped>
.d-flex {
    display: flex;
    justify-content: space-between;
    /* 使文字內容和圖片輪播圖之間的空間最大化 */
    align-items: flex-start;
    /* 使兩個區塊的頂部對齊 */
    margin-bottom: 50px;
}

.add-to-cart {
    background-color: #D69105;
    border-color: #D69105;
    border: 1px solid #D69105;
    color: rgb(255, 253, 250);
    border-radius: 5px;
    padding: 4px 15px 6px 15px;
    cursor: pointer;
    font-size: 16px;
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
    color: rgb(93, 83, 67);
    border: none;
    border-radius: 1px;
    padding: 12px 15px;
    cursor: pointer;
    font-size: 16px;
    text-align: center;
    width: 225px;
    margin-top: 8px;
}

.add-to-like:hover {
    color: #D69105;
}

.text-content {
    flex: 1;
    /* 文字內容佔據一部分空間 */
    margin-left: 150px;
    /* 調整文字內容與圖片輪播圖之間的距離 */
    margin-top: 30px;
    color: rgb(93, 83, 67);
}

/* 食譜描述的設定 */
.recipe-info {
    margin-top: 20px;
}

/* 食譜照片的輪播圖 */
.image-carousel {
    position: relative;
    max-width: 500px;
    margin: 0 auto;
    flex: 1;
    /* 圖片輪播佔據另一部分空間 */
}

.carousel-image {
    width: 500px;
    height: 500px;
    /* 設置固定高度 */
    object-fit: cover;
    /* 保持圖片比例，裁剪超出的部分 */
}

.carousel-container {
    position: relative;
}

.carousel-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    color: rgb(201, 192, 176);
    border: none;
    padding: 0;
    cursor: pointer;
    font-size: 30px;
}


.prev {
    left: -40px;
    /* 調整這個值以改變按鈕距離圖片的距離 */
}

.next {
    right: -40px;
    /* 調整這個值以改變按鈕距離圖片的距離 */
}

.image-indicators {
    text-align: center;
    margin-top: 10px;
    font-size: 5px;
}

.image-indicators span {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgb(202, 194, 181);
    margin: 0 5px;
    cursor: pointer;
}

.image-indicators span.active {
    background: rgb(121, 106, 84);
}




/* 相關食材的設定 */
.ingredient-section {
    margin: 20px 0;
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
    flex-wrap: wrap;
    justify-content: start;
    gap: 20px;
}

.ingredient-item {
    width: calc(33.333% - 20px);
    max-width: 160px;
    height: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    /* background-color: #f6f1e9; */
    border-radius: 5px;
    overflow: hidden;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.ingredient-image {
    width: 100%;
    height: 150px;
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


/* 覆蓋 SweetAlert2 確認按鈕的滑鼠懸停效果 */
.swal2-confirm:hover {
    color: white !important;
    /* 設置滑鼠懸停時的文字顏色為白色 */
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