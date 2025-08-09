<template>
    <h3>註冊</h3>
    <form @submit.prevent="handleSubmit">
        <div>
            <label for="name">姓名：</label>
            <input type="text" id="name" v-model="name" required />
        </div>
        <div>
            <label for="email">電子郵件：</label>
            <input 
                type="email" 
                id="email" 
                v-model="email" 
                @input="validateEmail" 
                :class="{ 'invalid': emailError }" 
                required 
            />
            <span v-if="emailError" class="error-message">{{ emailError }}</span>
        </div>
        <div>
            <label for="phone">手機：</label>
            <input type="tel" id="phone" v-model="phone" required />
        </div>
        <div>
            <label for="password">密碼：</label>
            <input type="password" id="password" v-model="password" required />
        </div>
        <div>
            <label for="confirmPassword">確認密碼：</label>
            <input type="password" id="confirmPassword" v-model="confirmPassword" required />
        </div>
        <div>
            <label for="photo">照片：</label>
            <input type="file" @change="handleFileUpload" />
        </div>
        <button type="submit" :disabled="emailError2">註冊</button>
    </form>
</template>

<script setup>
import { ref,onMounted } from 'vue'; 
import axios from 'axios';
import { useRouter } from 'vue-router'; // 引入 useRouter
import useCustomerStore from "@/stores/customer.js"

const customerStore = useCustomerStore();
const name = ref('');
const email = ref('');
const phone = ref('');
const password = ref('');
const confirmPassword = ref('');
const photo = ref(null); 
const emailError = ref('');
const emailError2 = ref(false);

const router = useRouter(); // 使用 useRouter

function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        emailError.value = '請輸入有效的信箱地址';
        emailError2.value = true;
    } else {
        emailError.value = '';
        emailError2.value = false;
    }
}

function handleFileUpload(event) {
    photo.value = event.target.files[0];
}

async function handleSubmit() {
    if (emailError.value) {
        alert('請修正表單中的錯誤');
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert('密碼不符合');
        return;
    }

    try {
        const customerJson = JSON.stringify({
            customerName: name.value,
            email: email.value,
            phoneNumber: phone.value,
            password: password.value,
            CustomerDetail: {
                photo:''
            }
        });

        const formData = new FormData();
        formData.append("customersJson", customerJson);
        formData.append("photo", photo.value); 

        const response = await axios.post("http://localhost:8080/mealminute/customers", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });

        alert(response.data); 

        // 註冊成功後跳轉到登入頁面
        router.push({ name: 'login-link' }); 

    } catch (error) {
        alert('註冊失敗，請稍後再試。');
    }
}

onMounted(() => {
    if (customerStore.isLoggedIn) {
        router.push("/");
    }
});
</script>


<style scoped>
form {
    max-width: 400px;
    margin: 0 auto;
    padding: 1rem;
    border: 1px solid #ccc;
    border-radius: 8px;
    background-color: #f9f9f9;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
}

h3 {
    text-align: center;
    color: #333;
    margin-bottom: 1rem;
}

div {
    margin-bottom: 1rem;
}

label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: bold;
    color: #555;
}

input[type="text"],
input[type="email"],
input[type="tel"],
input[type="password"],
input[type="file"] {
    width: 100%;
    padding: 0.5rem;
    margin-bottom: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    box-sizing: border-box;
    font-size: 1rem;
}

button {
    width: 100%;
    padding: 0.75rem;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
}

button:disabled {
    background-color: #ccc;
    cursor: not-allowed;
}

button:hover:enabled {
    background-color: #45a049;
}

.invalid {
    border-color: red;
}

.error-message {
    color: red;
    font-size: 0.875rem;
}

@media (max-width: 480px) {
    form {
        padding: 0.5rem;
    }

    button {
        font-size: 0.9rem;
    }
}
</style>
