<template>
  <div class="check-email-container">
    <h3>檢查信箱</h3>
    <form @submit.prevent="checkEmail">
      <label for="email">請輸入信箱：</label>
      <input type="email" id="email" v-model="email" placeholder="輸入信箱地址">
      
      <button type="submit" class="submit-button">檢查</button>
    </form>
    
    <div v-if="message" class="message" :class="{ 'success': success, 'error': !success }">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const email = ref('');
const message = ref('');
const success = ref(false);
const router = useRouter(); // 引入 router 以便進行頁面跳轉

async function checkEmail() {
  // 檢查信箱是否為空
  if (!email.value) {
    message.value = '請輸入信箱';
    success.value = false;
    return;
  }

  try {
    await axios.post('http://localhost:8080/mealminute/checkEmail', {
      cusEmail: email.value
    }).then(function(response){
      const result = response.data;
      message.value = result.message;
      success.value = result.success;
  
      // 如果信箱存在且檢查成功，跳轉到 updatePassword 頁面
      if (result.success) {
        router.push({ path: `/updatePassword/${email.value}` });
      }
      
    })

  } catch (error) {
    console.error('檢查信箱發生錯誤:', error);
    message.value = '伺服器發生錯誤，請稍後再試';
    success.value = false;
  }
}
</script>

<style scoped>
.check-email-container {
  max-width: 400px;
  margin: auto;
  font-family: Arial, sans-serif;
  text-align: center;
}

label {
  display: block;
  margin-bottom: 10px;
}

input[type="email"] {
  width: 100%;
  padding: 8px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.submit-button {
  display: inline-block;
  padding: 10px 20px;
  background-color: #28a745; /* 綠色 */
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.submit-button:hover {
  background-color: #218838; /* 深綠色 */
}

.message {
  margin-top: 20px;
  font-size: 16px;
}

.success {
  color: green;
}

.error {
  color: red;
}
</style>
