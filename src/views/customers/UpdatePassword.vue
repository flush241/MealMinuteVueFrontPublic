<template>
  <div v-if="customer != null">
    <h3>更新 {{ customer.customerName }} 的密碼</h3>
    <form @submit.prevent="updatePassword">
      <label>新密碼：</label>
      <input type="password" v-model="newPassword" required><br>

      <label>確認新密碼：</label>
      <input type="password" v-model="confirmPassword" required><br>

      <button type="submit" class="submit-button">更新密碼</button>
    </form>
  </div>
  <div v-else>
    <p>正在加載資料...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRoute, useRouter } from 'vue-router';

const newPassword = ref('');
const confirmPassword = ref('');
const customer = ref(null);
const route = useRoute();
const router = useRouter();
const email = route.params.email;

async function fetchCustomerData() {
  try {
    const response = await axios.get(`http://localhost:8080/mealminute/getCustomerByEmail`, {
      params: { email: email }
    });
    customer.value = response.data;
  } catch (error) {
    console.error('獲取資料失敗:', error);
  }
}

async function updatePassword() {
  // 檢查新密碼與確認密碼是否一致
  if (newPassword.value !== confirmPassword.value) {
    alert('新密碼與確認密碼不一致');
    return;
  }

  try {
    const payload = {
      email: email,
      newPassword: newPassword.value
    };

    await axios.put(`http://localhost:8080/mealminute/updatePassword`, payload, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    alert('密碼更新成功！');
    router.push({ path: `/login` });
  } catch (error) {
    console.error('密碼更新失敗:', error);
    alert('密碼更新失敗，請再試一次');
  }
}

onMounted(() => {
  fetchCustomerData();
});
</script>

<style scoped>
form {
  max-width: 400px;
  margin: auto;
  font-family: Arial, sans-serif;
}

label {
  display: block;
  margin: 10px 0 5px;
}

input[type="password"] {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.submit-button {
  display: block;
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
}

.submit-button:hover {
  background-color: #0056b3;
}
</style>
