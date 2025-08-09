<template>
    <div class="body">
        <div class="d-flex justify-content-center flex-wrap" >
            <div><img src="@/assets/images/allRecipe.png" class="zoom-image" @click="allRecipe"></div>
            <div><img src="@/assets/images/chinesedishes.png" class="zoom-image" @click="clickToCategory('中式料理')"></div>
            <div><img src="@/assets/images/westernDishes.png" class="zoom-image" @click="clickToCategory('美式料理')"></div>
            <div><img src="@/assets/images/japaneseDishes.png" class="zoom-image" @click="clickToCategory('日式料理')"></div>
        </div>
        <div class="d-flex justify-content-start flex-wrap" style="margin-left: 20px;">
            <div><img src="@/assets/images/koreanfood.png" class="zoom-image" @click="clickToCategory('韓式料理')"></div>
            <div><img src="@/assets/images/taifood.png" class="zoom-image" @click="clickToCategory('泰式料理')"></div>
            <div><img src="@/assets/images/vegan.png" class="zoom-image" @click="clickToCategory('蔬食料理')"></div>
            <div><img src="@/assets/images/dessert.png" class="zoom-image" @click="clickToCategory('甜點')"></div>
        </div>
    </div>
</template>
    
<script setup>
    import { useRouter } from 'vue-router';
    const router = useRouter();
    const clickToCategory = (category) => {
  // 透過 router 進行頁面導航，帶上類別名稱作為路徑參數
  router.push({ name: 'recipePageByCategory', params: { categoryName: category } });
};

    const allRecipe = () => {
      router.push('/recipe/all'); // 將 '/all-recipes' 替換為對應的路由路徑
    };



</script>
<style scoped>


.image-container {
    overflow: hidden; /* 防止放大後圖片超出邊界 */
}

.zoom-image {
    width: 370px;
    transition: transform 0.3s ease; /* 平滑過渡效果 */
}

.zoom-image:hover {
    transform: scale(1.1); /* 滑鼠移入時放大10% */
}
</style>