<template>
  <div class="return-container">
    <h2 class="text-center">退貨詳情</h2>
    <div class="return-details">
      <div class="detail-row">
        <span class="detail-label">訂單編號：</span>
        <span class="detail-value">{{ orders.orderId }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">退貨日期：</span>
        <span class="detail-value">{{ getCurrentDate() }}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">退貨原因：</span>
        <input
          type="text"
          class="form-control"
          id="returnReason"
          v-model="returnReason"
          placeholder="請輸入退貨原因..."
        />
      </div>
      <div class="detail-row">
        <span class="detail-label">處理方式：</span>
        <select
          class="form-control"
          id="handlingMethod"
          v-model="handlingMethod"
        >
          <option value="">請選擇處理方式</option>
          <option value="換貨">換貨</option>
          <option value="退款">退款</option>
        </select>
      </div>

      <div class="detail-row">
        <span class="detail-label">退貨金額：</span>
        <span class="detail-value">{{ orders.orderAmount }}</span>
      </div>
    </div>

    <h3 class="text-center">退貨商品列表</h3>
    <div class="return-list">
      <table>
        <thead>
          <tr>
            <th>食材名稱</th>
            <th>食材數量</th>
            <th>食材單價</th>
            <th>金額</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in orders.returnOrderDetailDto"
            :key="item.orderDetailId"
          >
            <td>{{ item.ingredientName }}</td>
            <td>{{ item.quantity }}</td>
            <td>{{ item.price }}</td>
            <td>{{ item.totalAmount }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="button-group">
      <button @click="cancelReturn()" class="btn-cancel">取消退貨</button>
      <button @click="submitReturn()" class="btn-confirm">確認退貨</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import axiosapi from "@/plugins/axios.js";
import router from "@/router/router.js";
const route = useRoute();

function getCurrentDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

let orders = ref([]);

const returnReason = ref("");
const handlingMethod = ref("");

async function fetchOrderInfo(customerId, orderId) {
  try {
    const response = await axiosapi.get(
      `/returnorders/order/${customerId}/${orderId}`
    );
    orders.value = response.data;
  } catch (error) {
    console.error("Error fetching recipe info:", error);
  }
}

onMounted(() => {
  const orderId = route.params.orderId;
  const customerId = route.params.customerId;

  fetchOrderInfo(customerId, orderId);
});

function cancelReturn() {
  // 使用 Vue Router 的 go(-1) 方法回到上一頁
  router.go(-1);
}

async function submitReturn() {
  try {
    if (!handlingMethod.value) {
      alert("請選擇處理方式");
      return;
    }

    const response = await axiosapi.post("/returnorders/check", {
      orderId: orders.value.orderId,
      returnDate: getCurrentDate(),
      returnReason: returnReason.value,
      handlingMethod: handlingMethod.value,
      orderInfo: orders.value,
      // Add any other necessary data here
    });
    returnOrderStatus();
    await router.push("/orders");
    // Handle success, e.g., redirect to another page or show a success message
  } catch (error) {
    console.error("Error submitting return:", error);
  }
}

import useCustomerStore from '@/stores/customer.js';
const customer = useCustomerStore();


function returnOrderStatus() {
  const orderId = route.params.orderId;
    let request = {
        customerId: customer.customerId,
        orderId: route.params.orderId
    };

    console.log('發送請求至 /orders/showorder:', orderId);
    axiosapi.get(`/orders/showorder/${orderId}`).then((response) => {
        console.log('從 /orders/showorder 收到回應:', response);
        if (response != null) {
            const findOrder = response.data.list;
            if (findOrder && findOrder.length > 0) {
                const status = findOrder[0].orderStatus;
                const paymentMethod = findOrder[0].paymentMethod;
                console.log('訂單狀態:', status);
                if (status != null && status !== '') {
                    console.log('發送請求至 /orders/return:', request);
                    axiosapi.put("/orders/return", request).then((response) => {
                        console.log('從 /orders/return 收到回應:', response);
                    }).catch((error) => {
                        console.error('在 /orders/return 發生錯誤:', error.response ? error.response.data : error);
                    });
                } else {
                    console.log('訂單狀態為空或不存在。');
                }
                if (paymentMethod === 'LINEPAY' && handlingMethod.value === '退款') {
                  console.log(paymentMethod);
                  console.log(handlingMethod.value)
                    axiosapi.post(`/linepay/refund/${orderId}`).then((response) => {
                        console.log(response);
                    }).catch((error) => {
                        console.log(error);
                    })
                }
            } else {
                console.log('回應中找不到訂單。');
            }
        } else {
            console.log('回應為空。');
        }
    }).catch((error) => {
        console.error('在 /orders/showorder 發生錯誤:', error.response ? error.response.data : error);
    });
}
</script>

<style scoped>
.return-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.15);
}

h2.text-center,
h3.text-center {
  text-align: center;
  color: #3b5998;
  margin-bottom: 1.5rem;
}

.return-details {
  margin-bottom: 2rem;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 16px;
}

.detail-label {
  font-weight: bold;
  color: #333;
}

.detail-value {
  color: #555;
}

.return-list {
  margin-bottom: 2rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #333;
}

th,
td {
  padding: 10px;
  border-bottom: 1px solid #ddd;
  text-align: left;
}

th {
  background-color: #3b5998;
  color: white;
}

tr:nth-child(even) {
  background-color: #f9f9f9;
}

tr:hover {
  background-color: #e6f7ff;
}

.button-group {
  display: flex;
  justify-content: space-between;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.btn-cancel {
  background-color: #ff6b6b;
  color: #fff;
}

.btn-cancel:hover {
  background-color: #d64545;
}

.btn-confirm {
  background-color: #3b5998;
  color: #fff;
}

.btn-confirm:hover {
  background-color: #2d4373;
}
</style>
