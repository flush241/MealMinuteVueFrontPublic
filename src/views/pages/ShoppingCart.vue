<template>
    <div class="cartscreen">
        <div class="cartscreen__left">
        <h2>您的購物車</h2>
        <CartItem v-if="carts && carts.length > 0" v-for="cart in carts" :key="cart.ingredientId" :cart="cart" @toDetail="toDetail" @minusOne="minusOne" @plusOne="plusOne" @delete="deleteCart" @dochange="changeCheck"></CartItem>
        <div v-else class="cartitem_noitem">
            <p class="cartitem__name">購物車裡面沒有商品</p>
            <RouterLink to="/ingredients"><span class="cartitem__link">去選購食材</span></RouterLink>
            <br>
            <RouterLink to="/recipe/category"><span class="cartitem__link">去瀏覽食譜</span></RouterLink>
        </div>
        </div>
        <div class="cartscreen__right">
        <div class="summary">
            <h2>結帳明細</h2>
        </div>
        <div class="cartscreen__info">
            <p>總共 {{ count }} 件</p>
            <p>NT${{ total }}</p>
        </div>
        <div>
            <button @click="checkOut" class="checkout-btn">去結帳</button>
        </div>
        </div>
    </div>
</template>
    
<script setup>
    import CartItem from '@/components/shoppingCart/CartItem.vue';
    import { onMounted } from 'vue';
    import { ref } from 'vue';
    import axiosapi from '@/plugins/axios.js';
    import Swal from 'sweetalert2';
    import useCustomerStore from '@/stores/customer.js';
    import { useRouter } from 'vue-router';
    const router = useRouter();
    const customerStore = useCustomerStore();
    const domain = import.meta.env.VITE_API_URL
    onMounted((function(){
        if(customerStore.isLoggedIn==false){
            router.push("/login")
        }
        callShoppingcart();
    }))
    let carts = ref([]);

    function callShoppingcart(){
    const customerId = customerStore.customerId;
    axiosapi.get("/shoppingcart/find", {
    params: {
        customerId: customerId
    }
    }).then(function(response){
    carts.value = response.data.list;
    total.value = 0;
    count.value = 0;
    }).catch(function(error){
    console.log(error);
    })
}

function toDetail(id){
    router.push(`/ingredients/detail/${id}`)
}

function plusOne(id,quantity,check,number,price){
    cartDtos = [] // 清空勾選的食材陣列
    let cartpost = {
        customerId:customerStore.customerId,
        ingredientId:id,
        quantity:quantity+1
    };
    axiosapi.post("/shoppingcart/add",cartpost).then(function(response){
        callShoppingcart();
        if(check){
            total.value = total.value + price;
        }
    }).catch(function(error){
        console.log(error);
        Swal.fire({
            text: '加入購物車失敗',
            icon: 'error',
            allowOutsideClick: true,
            confirmButtonText: '確認',
        })
    })
}

function minusOne(id,quantity,check,number,price){
    cartDtos = [] // 清空勾選的食材陣列
    if(quantity <= 1){
        deleteCart(id,check,number);
        return;
    }
    let cartpost = {
        customerId:customerStore.customerId,
        ingredientId:id,
        quantity:quantity-1
    };
    quantity = quantity-1;
    axiosapi.put("/shoppingcart/minusOneVol",cartpost).then(function(response){
        if(check){
            total.value = total.value - price;
        }
        callShoppingcart();
    }).catch(function(error){
        console.log(error);
        Swal.fire({
                text: '減少數量失敗',
                icon: 'error',
                allowOutsideClick: true,
                confirmButtonText: '確認',
            })
    })
}

function deleteCart(id,check,number){
    let cartpost={
        customerId:customerStore.customerId,
        ingredientId:id,
    }
    Swal.fire({
        text:"確定刪除？",
        icon: 'warning',
        allowOutsideClick: false,
        confirmButtonText: '確認',
        showCancelButton: true,
        cancelButtonText: '取消'
    }).then(function(result){
        if(result.isConfirmed){
            axiosapi.delete("/shoppingcart/deleteCart",{
                data: cartpost
            }).then(function(response){
                callShoppingcart();
                if(check){
                    total.value = total.value - number;
                    count.value = count.value -1;
                }
            }).catch(function(error){
                console.log(error);
                Swal.fire({
                    text: '減少數量失敗',
                    icon: 'error',
                    allowOutsideClick: true,
                    confirmButtonText: '確認',
                })
            })
        }
    }).catch(function(error){
        console.log(error);
    })
    
}

// 要轉到結帳的dto陣列
let cartDtos = []

// 計算選購總金額、件數
let total = ref(0);
let count = ref(0);
function changeCheck(check,number,id,quantity){
    let cartDto = {
        customerId:customerStore.customerId,
        ingredientId:id,
        quantity:quantity
    }

    if(!check){
        total.value = total.value - number;
        count.value = count.value - 1;
        // 找到該 cartDto 在陣列中的索引
        const index = cartDtos.findIndex(dto => 
            dto.customerId === cartDto.customerId && 
            dto.ingredientId === cartDto.ingredientId && 
            dto.quantity === cartDto.quantity
        );

        // 如果找到了，移除該元素
        if (index !== -1) {
            cartDtos.splice(index, 1);
        }
        
    }else{
        total.value = total.value + number;
        count.value = count.value + 1;
        // 添加 cartDto 到陣列中（避免重複）
        const exists = cartDtos.some(dto => 
            dto.customerId === cartDto.customerId && 
            dto.ingredientId === cartDto.ingredientId && 
            dto.quantity === cartDto.quantity
        );

        if (!exists) {
            cartDtos.push(cartDto);
        }
        
    }
}

function checkOut(){
    if(cartDtos.length == 0){
        Swal.fire({
            text:"未勾選食材",
            icon: 'warning',
            allowOutsideClick: false,
            confirmButtonText: '確認'
        })
        return;
    }
    let orders = ref({
        orderAmount:0,
        orderId:0,
        orderRemark:"",
        orderStatus:"",
        orderTime:"",
        paymentMethod:"",
        paymentTime:""
    })
    axiosapi.post("/orders/gotocheckout",cartDtos).then(function(response){
        console.log(response);
        orders.value = response.data;
        console.log(orders.value.orderId);
        console.log(orders.value.orderAmount);
        router.push(`/checkout/${orders.value.orderId}`);
    }).catch(function(error){
        console.log(error);
    })
}

</script>
    
<style scoped>
.cartscreen {
  display: flex;
  max-width: 1100px;
  margin: 2rem auto;
  background-color: #f4f4f9;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.cartscreen h2 {
  margin-bottom: 1.5rem;
  font-size: 1.75rem;
  color: var(--bs-heading-color);
}

.cartscreen__left {
  flex: 0.7;
  margin-right: 2rem;
  padding: 1rem;
}

.cartscreen__right {
  flex: 0.3;
  background: #f6f6f6;
  color: var(--bs-heading-color);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.cartscreen__right .summary {
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}

.cartscreen__info p {
  margin-bottom: 1rem;
  font-size: 1.25rem;
}

.checkout-btn {
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, #ff7a18, #e52e71);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.25rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.checkout-btn:hover {
  background: linear-gradient(135deg, #e52e71, #ff7a18);
}

.cartitem_noitem {
  width: 100%;
  padding: 2rem;
  text-align: center;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.cartitem__name {
  font-size: 1.5rem;
  color: var(--bs-heading-color);
  margin-bottom: 1rem;
}

.cartitem__link {
  color: var(--bs-heading-color);
  font-size: 1.25rem;
  text-decoration: none;
  cursor: pointer;
}

.cartitem__link:hover {
  text-decoration: underline;
}
</style>