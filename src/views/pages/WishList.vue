<template>
        <div class="order_table">
                <table>
                        <thead>
                                <tr>
                                        <th>食譜</th>
                                        <th>食譜資訊</th>
                                        <th>移除最愛</th>
                                </tr>
                        </thead>

                        <tbody v-for="recipe in favoriteItems" :key="recipe.recipe.recipeId">
                                <tr>
                                        <td>
                                                <router-link
                                                        :to="{ name: 'recipeDetail', params: { id: recipe.recipe.recipeId } }">
                                                        <img :src="recipe.recipeImage" class="ingredient-image" />
                                                </router-link>
                                        </td>
                                        <td>{{ recipe.recipe.recipeName }}</td>

                                        <td>
                                                <button @click="callRemove(recipe.recipe.recipeId)"><font-awesome-icon
                                                                icon="fa-solid fa-trash-can"
                                                                style="font-size: 25px; margin-left: 20px;" /></button>
                                        </td>
                                </tr>
                        </tbody>
                </table>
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
import { ref, onMounted, onUnmounted } from 'vue';
import axiosapi from '@/plugins/axios.js';
import { useRouter } from 'vue-router';
import useCustomerStore from '@/stores/customer.js';
import Swal from 'sweetalert2';


const domain = import.meta.env.VITE_API_URL
const router = useRouter();
const customerStore = useCustomerStore();
let favoriteItems = ref([]);

onMounted(function () {
        if (customerStore.isLoggedIn == false) {
                router.push("/login");
        }
        callWishList();
});

async function callWishList() {
        try {
                const response = await axiosapi.get(`/wishList/${customerStore.customerId}`);

                favoriteItems.value = response.data.map(item => {
                        return {
                                ...item
                        };
                });

                const recipesWithImages = await Promise.all(favoriteItems.value.map(async (recipe) => {
                        // 使用 @RequestParam 傳遞 recipeId
                        const imageResponse = await axiosapi.get(`/recipeImg`, {
                                params: { recipeId: recipe.recipe.recipeId }
                        });

                        // 假設每個食譜只需要顯示第一張圖片
                        if (imageResponse.data && imageResponse.data.length > 0) {
                                recipe.recipeImage = domain + imageResponse.data[0].imgUrl;
                        } else {
                                // 沒有圖片時設置一個默認圖片
                                recipe.recipeImage = '/assets/images/noimage.png';
                        }
                        return recipe;
                }));

                favoriteItems.value = recipesWithImages;

        } catch (error) {
                console.error('Error fetching recipe ingredients or images:', error);
        }
}


// 用於移除最愛的函式
function callRemove(id) {
        let removeInfo = {
                customerId: customerStore.customerId,
                recipeId: id
        };
        Swal.fire({
                text: "確定要移除嗎？",
                icon: 'warning',
                allowOutsideClick: false,
                confirmButtonText: '確認',
                showCancelButton: true,
                cancelButtonText: '取消',
                confirmButtonColor: "#a5957e",
                cancelButtonColor: "#AB3B3A",
        }).then(function (result) {
                if (result.isConfirmed) {
                        Swal.fire({
                                text: "Loading......",
                                showConfirmButton: false,
                                allowOutsideClick: false,
                        });
                        axiosapi.delete("/wishList", { data: removeInfo }).then(function (response) {
                                console.log(response)
                                if (response.data === "移除成功") {
                                        Swal.fire({
                                                text: "移除成功",
                                                icon: 'success',
                                                allowOutsideClick: false,
                                                confirmButtonText: '確認',
                                                confirmButtonColor: "#a5957e",
                                        }).then(function () {
                                                // 刪除成功後自動刷新頁面
                                                location.reload();
                                        });
                                } else {
                                        Swal.fire({
                                                text: response.data.message,
                                                icon: 'warning',
                                                allowOutsideClick: false,
                                                confirmButtonText: '確認',
                                                confirmButtonColor: "#a5957e"
                                        });
                                }
                        }).catch(function (error) {
                                console.log("callRemove error", error);
                                Swal.fire({
                                        text: '失敗：' + error.message,
                                        icon: 'error',
                                        allowOutsideClick: false,
                                        confirmButtonText: '確認',
                                        confirmButtonColor: "#a5957e"
                                });
                        });
                }
        });
}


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

<style scoped>
/* 設置表格容器的寬度和顯示方式 */
.order_table {
    max-width: 1100px; /* 設置最大寬度 */
    margin: 2rem auto; /* 自動對齊至頁面中央 */
    padding: 1rem; /* 增加內部空白 */
    box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1); /* 添加陰影效果 */
    border-radius: 10px; /* 圓角效果 */
    overflow-x: auto; /* 當表格寬度超過容器時，允許橫向滾動 */
}

/* 設置表格樣式 */
table {
    width: 100%; /* 表格寬度占滿容器 */
    border-collapse: collapse; /* 合併表格邊框 */
    text-align: center; /* 置中所有表格內容 */
}

/* 表頭樣式 */
th {
    background-color: rgb(171, 158, 140); /* 背景色為棕色 */
    color: white; /* 字體顏色為白色 */
    padding: 13px 15px; /* 增加內部空白 */
    padding-bottom: 10px;
    font-weight: bold; /* 字體加粗 */
    text-align: center; /* 文字置中對齊 */
    width: 33.33%; /* 保證每一列的寬度一致 */
    font-size: 18px; /* 調整表頭字體大小 */
}

/* 表格行樣式 */
td {
    padding: 12px 15px; /* 增加內部空白 */
    border-bottom: 1px solid #ddd; /* 行間添加邊框 */
    text-align: center; /* 文字置中對齊 */
    font-size: 17px; /* 調整單元格字體大小 */
    color: rgb(103, 80, 46);
}

/* 設置圖片寬度和對齊 */
.ingredient-image {
    max-width: 150px; /* 限制圖片寬度 */
    height: auto; /* 自動調整圖片高度，保持比例 */
    display: block;
    margin: 0 auto; /* 圖片置中 */
}

/* 間隔行的背景色 */
tr:nth-child(even) {
    background-color: #f2f2f2; /* 偶數行背景色 */
}

/* 表格行的 hover 效果 */
tr:hover {
    background-color: #f8f3ee; /* 鼠標懸停時改變行背景色 */
}

/* 按鈕樣式 */
button {
    color: rgb(165, 149, 126);
    cursor: pointer; /* 鼠標樣式 */
}

/* 按鈕的 hover 效果 */
button:hover {
    color: #D69105; /* 鼠標懸停時改變按鈕背景色 */
}


/* 覆蓋 SweetAlert2 確認按鈕的滑鼠懸停效果 */
.swal2-confirm:hover {
    color: white !important; /* 設置滑鼠懸停時的文字顏色為白色 */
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