<template>
  <div v-if="customer != null" class="container">
    <h3>更新 {{ customer.customerName }} 的基本資料</h3>
    <form @submit.prevent="updateCustomer">
      <label>姓名：</label>
      <input type="text" v-model="customer.customerName"><br>

      <label>信箱：</label>
      <input type="email" v-model="customer.email"><br>

      <label>電話：</label>
      <input type="text" v-model="customer.phoneNumber"><br>

      <label>地址：</label>
      <input type="text" v-model="customer.customerDetail.address"><br>

      <label>性別：</label>
      <span class="gender-options">
        <input type="radio" id="male" value="生理男" v-model="customer.customerDetail.gender">
        <label for="male">生理男</label>
        <input type="radio" id="female" value="生理女" v-model="customer.customerDetail.gender">
        <label for="female">生理女</label>
      </span><br>

      <label>生日：</label>
      <input type="date" v-model="customer.customerDetail.birthday"><br>

      <label>身高：</label>
      <input type="number" v-model="customer.customerDetail.height"><br>

      <label>體重：</label>
      <input type="number" v-model="customer.customerDetail.weight" class="weight-field"><br>

      <label>照片：</label>
      <input type="file" @change="handleFileUpload"><br>

      <button type="submit" class="submit-button">更新基本資料</button>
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
import useCustomerStore from "@/stores/customer.js";

const customerStore = useCustomerStore();
const customer = ref(null);
const route = useRoute();
const router = useRouter();
const file = ref(null);

async function fetchCustomerData(id) {
  try {
    let request = {
      headers: {
        "Authorization": customerStore.token
      }
    };

    const response = await axios.get(`http://localhost:8080/mealminute/customers/${id}`, request);
    customer.value = response.data;
  } catch (error) {
    console.error('獲取資料失敗:', error);
  }
}

async function updateCustomer() {
  try {
    const formData = new FormData();
    formData.append('customersJson', JSON.stringify(customer.value));

    // 如果有選擇照片，將其添加到 FormData 中
    if (file.value) {
      formData.append('photo', file.value);
    }

    const request = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': customerStore.token
      }
    };

    await axios.put(`http://localhost:8080/mealminute/customers/${customerStore.customerId}`, formData, request);
    alert('資料更新成功！');
    router.push({ path: `/customerProfile` });
  } catch (error) {
    console.error('更新資料失敗:', error);
  }
}

function handleFileUpload(event) {
  file.value = event.target.files[0];
  console.log(event.target.files[0]);
  console.log(file.value);
}

onMounted(() => {
  const customerId = route.params.customerId;
  fetchCustomerData(customerId);
});
</script>

<style scoped>
  .container{
    max-width: 400px;
  }

form {
  max-width: 400px;
  margin: auto;
  font-family: Arial, sans-serif;
}

label {
  display: block;
  margin: 10px 0 5px;
}

input[type="text"],
input[type="email"],
input[type="date"],
input[type="number"],
input[type="file"] {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.gender-options {
  display: flex;
  align-items: center;
  gap: 10px; /* 控制選項之間的距離 */
  margin-bottom: 5px; /* 縮小性別選項與其他區塊的距離 */
}

.gender-options input {
  margin-right: 5px; /* 控制 input 和 label 之間的距離 */
}

.weight-field {
  margin-bottom: 30px;
}

.submit-button {
  display: block;
  width: 100%;
  padding: 10px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
}

.submit-button:hover {
  background-color: #218838;
}
</style>
