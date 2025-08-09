<template>
    <h3 style="margin-top: 50px; margin-bottom: 20px;">登入</h3>
    <table class="login-table">
        <tr>
            <td>帳號:</td>
            <td><input type="text" name="email" v-model="email"></td>
            <td><span class="error">{{ errorMessages }}</span></td>
        </tr>
        <tr>
            <td>密碼:</td>
            <td><input type="password" name="password" v-model="password"></td>
            <td><span class="error">{{ errorMessages }}</span></td>
        </tr>
        <tr>
            <td></td>
            <td>
                <div class="button-group">
                    <button @click="login">登入</button>
                    <button @click="googleLogin" class="google-button">使用 Google 登入</button>
                </div>
            </td>
        </tr>
        <tr>
            <td></td>
            <td>
                <div class="button-group">
                    <button @click="toRegister">還沒有帳號嗎？立即註冊</button>
                    <button @click="forgotPassword">忘記密碼？</button>
                </div>
            </td>
        </tr>
    </table>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import useCustomerStore from "@/stores/customer.js"
import { onMounted } from 'vue';

const customerStore = useCustomerStore();
const email = ref('');
const password = ref('');
const errorMessages = ref('');
const router = useRouter();

// 登入功能
async function login() {
    if (email.value === '' || password.value === '') {
        errorMessages.value = '請輸入帳號和密碼';
        return;
    }

    try {
        const loginData = { email: email.value, password: password.value };
        const response = await axios.post('http://localhost:8080/mealminute/login', loginData);

        if (response.data.success) {
            if (response.data.customerStatus === false) {
                const token = "Bearer " + response.data.token;

                axios.defaults.headers.authorization = token;
                customerStore.setToken(token);
                customerStore.setEmail(response.data.email);
                customerStore.setPassword(response.data.password);
                customerStore.setCustomerId(response.data.customerId);
                customerStore.setCustomerName(response.data.CustomerName);
                customerStore.setLoggedin(true);

                alert("登入成功！");
                router.go(-1); // 回到上一頁
            } else {
                errorMessages.value = '帳號無法登入，權限不足';
            }
        } else {
            errorMessages.value = '登入失敗，請重新輸入';
        }
    } catch (error) {
        errorMessages.value = '登入失敗，請稍後再試';
        console.error(error);
    }
}

// Google 登入功能
async function googleLogin() {
    window.location.href = 'http://localhost:8080/mealminute/google-login';
    customerStore.isLoggedIn=true;
}

function toRegister() {
    router.push({ path: '/register' });
}

function forgotPassword() {
    router.push({ name: "checkEmail-link" });
}

onMounted(() => {
    if (customerStore.isLoggedIn) {
        router.go(-1);
    }
});
</script>

<style scoped>
h3 {
    text-align: center;
}

.login-table {
    margin: 0 auto;
    padding: 1rem;
    max-width: 400px;
    border: 1px solid #ccc;
    border-radius: 8px;
    background-color: #f9f9f9;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
}

.login-table td {
    padding: 0.5rem;
}

input[type="text"],
input[type="password"] {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    box-sizing: border-box;
    font-size: 1rem;
    background-color: white; /* 設定背景顏色為白色 */
    color: black; /* 設定文字顏色為黑色 */
}

.button-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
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

button:hover {
    background-color: #45a049;
}

.google-button {
    background-color: #4285F4;
}

.google-button:hover {
    background-color: #357ae8;
}

.error {
    color: red;
    font-size: 0.875rem;
}

@media (max-width: 480px) {
    .login-table {
        padding: 0.5rem;
    }

    button {
        font-size: 0.9rem;
    }
}
</style>
