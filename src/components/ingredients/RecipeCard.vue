<template>
    <div class="d-flex justify-content-center " style="margin-top: 50px; margin-bottom: 25px;" @click="handleClick">

        <div class="card" style="width: 16em; height: 300px;">
            <div>
                <img :src="firstImageUrl" class="card-img-top img" :alt="item.recipeName">
            </div>
            <div class="card-body">  
                <div>
                    <h6 class="card-title ingreName">{{ item.recipeName }}</h6>
                    <div class="header">{{ item.category }}</div>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { ref, onMounted } from 'vue';
import axiosapi from '@/plugins/axios.js';

const domain = import.meta.env.VITE_API_URL
const emits = defineEmits(["open-detail"]);
const props = defineProps({
    item: {
        type: Object,
        required: true
    }
});

// 用來存放第一張圖片的 URL
const firstImageUrl = ref('');

// 當組件掛載時調用此函數
onMounted(async () => {
    await fetchFirstImageUrl();
});

// 定義一個函數用於調用後端 API 獲取第一張圖片的 URL
async function fetchFirstImageUrl() {
    try {
        // 根據 recipeId 調用後端控制器
        const response = await axiosapi.get("/recipeImg", {
            params: {
                recipeId: props.item.recipeId
            }
        });

        // 獲取第一張圖片的 URL
        if (response.data && response.data.length > 0) {
            firstImageUrl.value = `${domain}${response.data[0].imgUrl}`; // 假設 imgUrl 是圖片 URL 的字段
        }
        // 如果沒有圖片或出錯，顯示預設圖片
        // firstImageUrl.value = '/path/to/default-image.jpg';
    } catch (error) {
        console.error('Error fetching image URL:', error);
        // 在錯誤情況下顯示預設圖片
        firstImageUrl.value = '/path/to/default-image.jpg';
    }
}

function handleClick() {
    emits('open-detail', props.item.recipeId); // 發出事件，並傳遞 recipeId
}
</script>

<style scoped>
.ingrebutton {
    color: #5e573e;
    /* font-weight: bold; */
    background-color: white;
    font-size: 26px;
    border: none;
    border-radius: 10%;
    /* padding: 4px 12px 4px 12px;
    margin-top: 10px; */
    box-sizing: border-box;
    margin: 0;
}

.ingreName {
    color: #928476;
    font-weight: bold;
    text-align: center;
    font-size: 18px;
    margin-top: 0px;
    padding-top: 0px;
}



.card {
    margin-top: 50px;
    border: none;
    background-color: transparent;
    box-sizing: border-box;
    border-top-left-radius: 0;
    /* 取消左上角圓角 */
    border-top-right-radius: 0;
    /* 取消右上角圓角 */
}

.img {
    width: 400px;
    height: 400px;
    object-fit: contain;
    max-width: 100%;
    /* 限制圖片的最大寬度 */
    max-height: 100%;
    /* 限制圖片的最大高度 */
    display: block;
    /* 確保圖片不顯示為 inline 元素 */
    box-sizing: border-box;
    margin-bottom: -150px;
    border-radius: 2%;
}

.card-body {
    display: flex;
    /* flex-direction: column; */
    /* align-items: center; */
    /* 中心對齊 */
    padding: 0;
    /* 去掉內邊距 */
    /* padding-top: 150px; */
}


.card-title {
    margin-top: 15px;
    /* 去掉上下邊距 */
}

.toTheCart {

    color: #D69105;
    font-size: 20px;
    text-align: center;
    /* 文字居中 */
}

.header {
    color: #D69105;
    margin: 0;
}
</style>