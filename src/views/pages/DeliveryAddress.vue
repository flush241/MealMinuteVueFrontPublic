<template>
    <form>
      <div>
        <label class="form-label">寄送地址</label>
        <input type="text" v-model="formData.customerAddress" id="customerAddress" class="form-control">
      </div>
      <div>
        <label class="form-label">選擇物流</label>
        <select name="" id="logistic" class="form-control" v-model="formData.logisticsID">
          <option value="">請選擇物流</option>
          <option v-for="logistic in logistics" :key="logistic.logisticsID" :value="logistic.logisticsID">{{ logistic.companyName }}</option>
        </select>
      </div>
      <!-- 新增一個 div 包起來，並讓它置中 -->
      <div class="button-container">
        <button @click="submitAddress" type="button" class="submit-button">送出</button>
      </div>
    </form>
  </template>
  
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
import useCustomerStore from "@/stores/customer.js";
import axiosapi from "@/plugins/axios.js";

const router = useRouter();
const route = useRoute();
const customer = useCustomerStore();
const orderId = (route.params.orderId)*1;
const details = ref([]);
const logistics = ref([])

onMounted(() => {
    axiosapi.get(`/orderDetail/order/${orderId}`).then((response) => {
        // console.log(response.data.list);
        details.value = response.data.list;
        // console.log(details.value);
    }).catch((error)=>{
        console.log(error);
    })
    ;

    axiosapi.get("/logistics").then((response) => {
        // console.log(response.data);
        logistics.value = response.data;
        // console.log(logistics.value);
    }).catch((error)=>{
        console.log(error);
    })
})

const formData = ref({
    orderID: orderId,
    logisticsID: '',
    driver: null,
    driverContact: null,
    customerAddress: '',
    shippingDate: null,
    estimatedArrivalTime: new Date(new Date().setDate(new Date().getDate() + 3)),
    deliveryDate: null,
    temperatureDuringTransport: '',
    deliveryStatus: '配送中'
});


function submitAddress(){
    console.log(formData.value); // 打印表單資料
    axiosapi.post("/deliverydetails/create", formData.value, {
    headers: {
        'Content-Type': 'application/json'
    }
    }).then((response)=>{
        console.log(response); // 成功提交後的回應
        router.push("/orders") // 成功後跳轉到 Orders 頁面
    }).catch((error)=>{
        console.error(error); // 錯誤時打印錯誤訊息
    })
}
</script>

<style scoped>
  /* 全局字體樣式，應用於頁面所有文字 */
  body {
    font-family: 'Arial', 'Helvetica', sans-serif;
    font-size: 16px; /* 頁面整體字體大小 */
    line-height: 1.6; /* 調整行距，提升可讀性 */
    color: #333; /* 使用深灰色來減少過於刺眼的黑色 */
  }

  .form-label {
    font-weight: bold; /* 表單標籤加粗 */
    font-size: 18px; /* 表單標籤字體稍大 */
  }

  .form-control {
    font-size: 16px; /* 表單輸入框的字體大小 */
    padding: 8px; /* 增加輸入框內部的填充 */
    margin-bottom: 15px; /* 增加表單項目之間的間距 */
    border-radius: 5px; /* 給輸入框添加圓角 */
    border: 1px solid #ccc; /* 添加輕微的邊框 */
  }

  .button-container {
    display: flex;
    justify-content: center; /* 將按鈕水平置中 */
    margin-top: 20px; /* 增加與表單的間距 */
  }

  .submit-button {
    background-color: #007bff; /* 按鈕背景顏色 */
    color: white; /* 按鈕文字顏色 */
    border: none; /* 移除邊框 */
    padding: 10px 20px; /* 調整內距 */
    border-radius: 5px; /* 圓角效果 */
    font-size: 16px; /* 字體大小 */
    cursor: pointer; /* 鼠標樣式 */
    transition: background-color 0.3s ease; /* 增加漸變效果 */
  }

  .submit-button:hover {
    background-color: #0056b3; /* 鼠標懸停時的背景顏色 */
  }
</style>
