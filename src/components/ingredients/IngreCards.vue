<template>
    <div class="d-flex justify-content-center " style="margin-top: 50px; margin-bottom: 25px;"  @click="handleClick">

        <div class="card" style="width: 16em; height: 400px;">

            <div class="card-body">
            <img :src="`${domain}${item.ingredientPicUrl}`" class="card-img-top img" :alt="item.ingredientName">
            
                <h6 class="card-title ingreName" >{{item.ingredientName }}</h6>
  <div class="d-flex justify-content-center align-items-center" style="width: 100%;">
  <div class="price">NT$ {{ item.price }}</div>

</div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { ref } from 'vue';

const domain = import.meta.env.VITE_API_URL
const emits = defineEmits(["open-detail"]);
const props = defineProps({
    item: {
        type: Object,
        required: true
    }
});

function handleClick() {
    emits('open-detail', props.item.ingredientId); // 發出事件，並傳遞 ingredientId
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

.price {
    font-size: 18px;
    text-align: center;
    color: #D69105;
    font-weight: 600;
    margin-top: 10px; /* 控制價格的上邊距 */
}

.card {
    border: none;
    background-color: transparent;
    box-sizing: border-box;
    border-top-left-radius: 0;  /* 取消左上角圓角 */
    border-top-right-radius: 0; /* 取消右上角圓角 */
}

.img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    max-width: 100%;
    /* 限制圖片的最大寬度 */
    max-height: 100%;
    /* 限制圖片的最大高度 */
    display: block;
    /* 確保圖片不顯示為 inline 元素 */
    box-sizing: border-box;
    margin-bottom: -50px; 
    border-top-left-radius: 0;   /* 取消圖片的左上角圓角 */
    border-top-right-radius: 0;  /* 取消圖片的右上角圓角 */
}

.card-body {
    display: flex;
    flex-direction: column;
    align-items: center; /* 中心對齊 */
    padding: 0; /* 去掉內邊距 */
    /* padding-top: 150px; */
}


.card-title {
    margin: 0; /* 去掉上下邊距 */
}

.toTheCart{

    color:  #D69105;
    font-size: 20px;
    text-align: center; /* 文字居中 */
}
</style>