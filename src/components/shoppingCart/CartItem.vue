<template>
        <div class="cartitem">
            <input class="form-check-input" type="checkbox" id="checkboxNoLabel" value="" aria-label="..." v-model="cart.checkCart" style="margin: 10px;" @change="emits('dochange',cart.checkCart,cart.ingredientQuantity*cart.ingredientPrice,cart.ingredientId,cart.ingredientQuantity)">
            
            <div class="cartitem__img" @click="emits('toDetail',cart.ingredientId)">
                <img :src="`${domain}${cart.ingredientPic}`" alt="product name" style="width: 100px"></img>
            </div>

            <div class="cartitem__name" @click="emits('toDetail',cart.ingredientId)">
                <p>{{ cart.ingredientName }}</p>
            </div>

            <p class="cartitem__price">NT${{ cart.ingredientPrice }}</p>

            <div class="quantity-control">
            <button type="button" class="btn  minusPlus" @click="emits('minusOne',cart.ingredientId,cart.ingredientQuantity,cart.checkCart,cart.ingredientQuantity*cart.ingredientPrice,cart.ingredientPrice)">
                <font-awesome-icon icon="fa-solid fa-minus" />
            </button>

            <input type="text" class="form-control numberInput" :value="cart.ingredientQuantity">
            
            <button type="button" class="btn input-group-btn minusPlus" @click="emits('plusOne',cart.ingredientId,cart.ingredientQuantity,cart.checkCart,cart.ingredientQuantity*cart.ingredientPrice,cart.ingredientPrice)">
                <font-awesome-icon icon="fa-solid fa-plus" />
            </button>
            </div>

            <button class="cartitem__deleteBtn" @click="emits('delete',cart.ingredientId,cart.checkCart,cart.ingredientQuantity*cart.ingredientPrice)">
                <font-awesome-icon :icon="['fas', 'trash-can']" />
                <i class="fas fa-trash">移除</i>
            </button>
        </div>
</template>
    
<script setup>
import { ref } from 'vue';

const props = defineProps(["cart"]);
const emits = defineEmits(["plusOne","minusOne","delete","dochange"]);
const domain = import.meta.env.VITE_API_URL

const amount = cart.ingredientPrice * cart.ingredientQuantity;
const checkCart = ref(cart.checkCart);

</script>
    
<style scoped>
.cartitem {
    width: 100%;
    padding: 1.5rem;
    margin-bottom: 10px;
    display: grid;
    grid-template-columns: 0.5fr 1fr 1fr 1fr 1.5fr 1fr;
    gap: 10px;
    background: #f6f6f6;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    place-items: center;
    transition: transform 0.3s ease;
}

.cartitem:hover {
    transform: translateY(-5px);
}

.cartitem__img img {
    border-radius: 8px;
    transition: transform 0.3s ease;
}

.cartitem__img img:hover {
    transform: scale(1.1);
    cursor: pointer;
}

.cartitem__name p {
    font-size: 18px;
    font-weight: bold;
    color: #796A54;
    margin: 0;
}

.cartitem__name:hover {
    text-decoration: underline;
    cursor: pointer;
}

.cartitem__price {
    font-size: 1.2rem;
    color: #796A54;
    margin-bottom: 0;
}

.quantity-control {
    display: flex;
    align-items: center;
    gap: 10px;
}

.numberInput {
    width: 60px;
    text-align: center;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 5px;
    background-color: #fef5e7;
    transition: border-color 0.3s ease;
    margin-bottom:0;
}

.numberInput:focus {
    border-color: #2980b9;
}

.minusPlus,
.plusMinus {
    padding: 5px 10px;
    border: none;
    background-color: #2980b9;
    color: white;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.2s;
}

.minusPlus:hover,
.plusMinus:hover {
    background-color: #1a5276;
    transform: scale(1.1);
}

.cartitem__deleteBtn {
    padding: 8px 14px;
    color: #fff;
    background: #ff6b6b;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.3s ease-out, transform 0.2s;
    margin-left: auto;
}

.cartitem__deleteBtn:hover,
.cartitem__deleteBtn:focus,
.cartitem__deleteBtn:active {
    background: #e74c3c;
    transform: scale(1.1);
}
</style>