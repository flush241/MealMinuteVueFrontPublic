<template>
  <div class="delivery-detail">
    <h2>配送詳情</h2>
    <div v-if="deliveryDetail">
      <p><strong>訂單編號：</strong> {{ deliveryDetail.orderID }}</p>
      <p><strong>物流編號：</strong> {{ deliveryDetail.logisticsID }}</p>
      <p><strong>司機：</strong> {{ deliveryDetail.driver }}</p>
      <p><strong>司機聯絡方式：</strong> {{ deliveryDetail.driverContact }}</p>
      <p><strong>客戶地址：</strong> {{ deliveryDetail.customerAddress }}</p>
      <p><strong>出貨日期：</strong> {{ formatDate(deliveryDetail.shippingDate) }}</p>
      <p><strong>預計到達時間：</strong> {{ formatDateTime(deliveryDetail.estimatedArrivalTime) }}</p>
      <p><strong>配送日期：</strong> {{ formatDate(deliveryDetail.deliveryDate) }}</p>
      <p><strong>運輸溫度：</strong> {{ deliveryDetail.temperatureDuringTransport }} °C</p>
      <p><strong>配送狀態：</strong> {{ deliveryDetail.deliveryStatus }}</p>
    </div>
    <div v-else>
      加載中...
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axiosapi from "@/plugins/axios.js";

const route = useRoute();
const deliveryDetail = ref(null);

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString();
};

const formatDateTime = (dateTimeString) => {
  if (!dateTimeString) return '';
  const date = new Date(dateTimeString);
  return date.toLocaleString();
};

onMounted(async () => {
  try {
    const response = await axiosapi.get(`/deliverydetails/order/${route.params.orderId}`);
    deliveryDetail.value = response.data;
  } catch (error) {
    console.error('Error fetching delivery details:', error);
  }
});
</script>

<style scoped>
.delivery-detail {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

h2 {
  color: #3b5998;
  margin-bottom: 20px;
}

p {
  margin-bottom: 10px;
}

strong {
  color: #3b5998;
}
</style>