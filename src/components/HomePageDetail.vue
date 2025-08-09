<template>

<div class="allFeaturette">

<!-- 關於我們 -->
<div class="row featurette justify-content-center text-center" >
  <div class="col-md-8">

    <img class="bd-placeholder-img" width="100%" height="100%" src="@/assets/images/aboutUs.png"/>


  </div>
</div>

<hr class="featurette-divider">

<!-- 推薦食材 -->
<div class="row featurette justify-content-center text-center" style="margin-top: -110px;">
  <div class="col-md-8">
    <h4 class="featurette-heading fw-normal lh-1 fw-bold" style="color:#756a5f; font-size: 2.2rem;">推薦食材</h4>
    <br>
    <br>
    <RecommendedIngredients></RecommendedIngredients>

  </div>
</div>

<hr class="featurette-divider">

<!-- 最新食譜 -->
<div class="row featurette justify-content-center text-center" style="margin-top: -110px;">
  <div class="col-md-8">
    <h4 class="featurette-heading fw-normal lh-1 fw-bold" style="color:#756a5f; font-size: 2.2rem;">最新食譜</h4>
    <br>
    <br>
    <LatestRecipe></LatestRecipe>

  </div>
</div>

<!-- 調整內容與footer區塊的距離 -->
<br class="featurette-divider"/>
<br class="featurette-divider"/>
<br class="featurette-divider"/>
<br class="featurette-divider"/>
<br class="featurette-divider"/>
<br class="featurette-divider"/>

</div>

<!-- 回到最上方按鈕 -->
<button 
            v-if="showButton" 
            class="scroll-to-top" 
            @click="scrollToTop">
            <font-awesome-icon icon="fa-solid fa-caret-up" style="font-size: 35px; margin-top: 3px;"/>
        </button>
</template>
    
<script setup>
    import '@/assets/css/carousel.css';
    import RecommendedIngredients from './ingredients/RecommendedIngredients.vue';
    import LatestRecipe from './ingredients/LatestRecipe.vue';
    import { ref, onMounted, onUnmounted } from 'vue';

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

</script>
    
<style>
     .b-example-divider {
       width: 100%;
       height: 3rem;
       background-color: rgba(0, 0, 0, .1);
       border: solid rgba(0, 0, 0, .15);
       border-width: 1px 0;
       box-shadow: inset 0 .5em 1.5em rgba(0, 0, 0, .1), inset 0 .125em .5em rgba(0, 0, 0, .15);
     }

     .b-example-vr {
       flex-shrink: 0;
       width: 1.5rem;
       height: 100vh;
     }

     .bi {
       vertical-align: -.125em;
       fill: currentColor;
     }

     .bd-mode-toggle {
       z-index: 1500;
     }

     .bd-mode-toggle .dropdown-menu .active .bi {
       display: block !important;
     }


     .lead {
  line-height: 1.6;
  text-align: justify;
  text-indent: 2em; /* 可以調整空格的大小，這裡的2em表示每段開頭縮進2個字符的寬度 */
  font-size: 20px;
  color: #785430;;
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