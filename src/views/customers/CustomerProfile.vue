<template>
  <div v-if="customer != null" class="member-profile">
    <img :src="customer.customerDetail.photo" alt="個人照片" v-if="customer.customerDetail.photo != null" class="profile-photo">
    <h3>{{ customer.customerName }} 的會員個人資料</h3>
    <p><strong>信箱：</strong> {{ customer.email }}</p>
    <p><strong>電話：</strong> {{ customer.phoneNumber }}</p>
    <p><strong>地址：</strong> {{ customer.customerDetail.address }}</p>
    <p><strong>性別：</strong> {{ customer.customerDetail.gender }}</p>
    <p><strong>生日：</strong> {{ formatDate(customer.customerDetail.birthday) }}</p>
    <p><strong>身高：</strong> {{ customer.customerDetail.height }} cm</p>
    <p><strong>體重：</strong> {{ customer.customerDetail.weight }} kg</p>
    <p><strong>創建時間：</strong> {{ customer.customerDetail.createdAt }}</p>
    
    <button @click="toUpdate" class="update-button">更新基本資料</button>
  </div>
  <div v-else>
    <p>正在加載資料...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import useCustomerStore from "@/stores/customer.js";
import { useRouter, useRoute } from 'vue-router';

const customerStore = useCustomerStore();
const customer = ref(null);
const router = useRouter();
const route = useRoute();

async function fetchCustomerData(id) {
  try {
    let request = {
      headers: {
        "Authorization": customerStore.token
      }
    };

    const response = await axios.get(`http://localhost:8080/mealminute/customers/${id}`, request);
    customer.value = response.data;
    // customer.value = response.data.map(customer=>{
    //   return{
    //     ...customer,
    //     createdAt:customer.customerDetail.createdAt.split(' ')[0]
    //   }
    // })
  } catch (error) {
    console.error('獲取資料失敗:', error);
  }
}

function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('zh-TW');
}

function formatDateTime(dateTime) {
  if (!dateTime) return '';
  return new Date(dateTime).toLocaleString('zh-TW');
}

// 導航到更新頁面
function toUpdate() {
  router.push({ name: 'updateCustomerProfile-link', params: {customerId:customerStore.customerId} });
}

onMounted(() => {
  const customerId = customerStore.customerId;
  fetchCustomerData(customerId);
});
</script>

<style scoped>
.member-profile {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin: auto;
  font-family: Arial, sans-serif;
}

.member-profile h3 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.member-profile p {
  font-size: 14px;
  color: #555;
  margin: 5px 0;
}

.member-profile strong {
  color: #000;
}

.profile-photo {
  display: block;
  width: 150px; /* 固定寬度 */
  height: 150px; /* 固定高度 */
  margin: 0 auto 20px;
  border-radius: 50%;
  border: 3px solid #2980b9; /* 使用藍色邊框 */
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.15);
  object-fit: cover; /* 確保圖片以適當比例填滿框 */
}

.update-button {
  display: block;
  width: 100%;
  padding: 10px;
  background-color: #28a745; /* 綠色 */
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 15px;
}

.update-button:hover {
  background-color: #218838; /* 深綠色 */
}
</style>
