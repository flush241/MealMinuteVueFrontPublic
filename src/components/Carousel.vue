<template>

  <!-- 輪播牆的圖片還沒設定 -->
    <div id="myCarousel" class="carousel slide mb-6" data-bs-ride="carousel">
   <div class="carousel-indicators">
     <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
     <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
     <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
   </div>
   <div class="carousel-inner">
     <div class="carousel-item active">
      <img class="bd-placeholder-img" width="100%" height="100%" src="@/assets/images/homeImage.png"/>
       <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"></svg> -->
       <div class="container">
         <div class="carousel-caption text-start">
           <!-- <h1>Example headline.</h1>
           <p class="opacity-75">Some representative placeholder content for the first slide of the carousel.</p>
           <p><a class="btn btn-lg btn-primary" href="#">Sign up today</a></p> -->
         </div>
       </div>
     </div>
     <div class="carousel-item">
       <img class="bd-placeholder-img" width="100%" height="100%" src="@/assets/images/homeImage2.jpg"/>
       <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"></svg> -->
       <div class="container">
         <div class="carousel-caption">
           <!-- <h1>Another example headline.</h1>
           <p>Some representative placeholder content for the second slide of the carousel.</p> -->
           <p><button class="btn image2button"><RouterLink class="image2a" to="/ingredients">開始逛逛</RouterLink></button></p>
         </div>
       </div>
     </div>
     <div class="carousel-item">
      <img class="bd-placeholder-img" width="100%" height="100%" src="@/assets/images/homeImage3.png"/>
       <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"></svg> -->
       <div class="container">
         <div class="carousel-caption text-end">
           <!-- <h1>One more for good measure.</h1>
           <p>Some representative placeholder content for the third slide of this carousel.</p> -->
           <p><button class="btn image3button"><RouterLink class="image3a" to="/recipe/category">揭開美味的秘密</RouterLink></button></p>
         </div>
       </div>
     </div>
   </div>
   <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
     <span class="carousel-control-prev-icon" aria-hidden="true"></span>
     <span class="visually-hidden">Previous</span>
   </button>
   <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
     <span class="carousel-control-next-icon" aria-hidden="true"></span>
     <span class="visually-hidden">Next</span>
   </button>
 </div>
</template>
   
<script setup>
   import '@/assets/css/carousel.css';
</script>
   
<style>
   .bd-placeholder-img {
       font-size: 1.125rem;
       text-anchor: middle;
       -webkit-user-select: none;
       -moz-user-select: none;
       user-select: none;
     }

     @media (min-width: 768px) {
       .bd-placeholder-img-lg {
         font-size: 3.5rem;
       }
     }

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

     .nav-scroller {
       position: relative;
       z-index: 2;
       height: 2.75rem;
       overflow-y: hidden;
     }

     .nav-scroller .nav {
       display: flex;
       flex-wrap: nowrap;
       padding-bottom: 1rem;
       margin-top: -1px;
       overflow-x: auto;
       text-align: center;
       white-space: nowrap;
       -webkit-overflow-scrolling: touch;
     }



     .bd-mode-toggle {
       z-index: 1500;
     }

     .bd-mode-toggle .dropdown-menu .active .bi {
       display: block !important;
     }



     /* 輪播牆圖片2設定 */
    .image2button {
      background-color: #b6a586;
      padding: 9px 12px;
      margin-top: 20px;
    }

    .image2button:hover {
      background-color: #d3c0a3;
    }

    .image2a {
      text-decoration: none; 
      font-size: 18px; 
      color: white; 
      font-weight: bold;
    }

    /* 輪播牆圖片3設定 */
    .image3button {
      background-color:  #e9a744;
      padding: 10px 14px;
    }

    .image3button:hover {
      background-color: #d8af71;
    }

    .image3a {
      text-decoration: none; 
      font-size: 21px; 
      color: white; 
      font-weight: bold;
    }
</style>