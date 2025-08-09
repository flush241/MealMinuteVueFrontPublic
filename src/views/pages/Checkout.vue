<template>
    <div class="checkoutBox">
      <div class="checkout_left">
        <h3>付款方式</h3>
        <div class="form-check" v-for="method in paymentMethods" :key="method.id">
          <input
            class="form-check-input"
            type="radio"
            name="paymentMethod"
            :id="method.id"
            v-model="paymentMethod"
            :value="method.value"
          />
          <label class="form-check-label" :for="method.id">
            {{ method.label }}
          </label>
        </div>
      </div>

      <div class="checkout_right">
        <h3>訂購明細</h3>
        <div class="details" v-for="detail in details" :key="detail.detailId">
          <div class="detail_name">{{ detail.ingredientName }}</div>
          <div class="detail_quantity">{{ detail.orderQuantity }}</div>
        </div>
        <div class="checkout_button">
          <button @click="gotopay">去付款</button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  import axiosapi from '@/plugins/axios.js';
  import router from '@/router/router';
  import useCustomerStore from '@/stores/customer.js';

  const customerStore = useCustomerStore();
  
  const route = useRoute();
  
  const orderId = ref(null);
  const details = ref([]);
  
  onMounted(function () {
    if(customerStore.isLoggedIn == false){
      router.push("/login");
    }

    orderId.value = route.params.oid;
    axiosapi.get(`/orders/showorder/${orderId.value}`).then(function(response){
      console.log(response.data);
      if(response.data === '' || customerStore.customerId != response.data.list[0].customerId || response.data.list[0].orderStatus === '已取消' || response.data.list[0].orderStatus === '已付款'){
        router.push("/");
        return;
      }
    }).catch(function(error){
      console.log(error);
      router.push("/");
      return;
    })

    console.log(orderId.value);
    axiosapi.get(`/orderDetail/order/${orderId.value}`).then(function (response) {
      console.log(response.data.list);
      details.value = response.data.list;
      console.log(details.value);
    });
  });
  
  const paymentMethod = ref(null);
  const paymentMethods = [
    { id: 'cod', label: '貨到付款', value: '貨到付款' },
    { id: 'linepay', label: 'LINE PAY', value: 'LINE PAY' },
  ];
  
  function gotopay() {
    if (paymentMethod.value === 'LINE PAY') {
      axiosapi.post(`/linepay/request/${orderId.value}`).then(function (response) {
        console.log(response.data);
        window.location = response.data.info.paymentUrl.web;
      }).catch(function (error) {
        console.log(error);
      });
    } else {
      axiosapi.put(`/orders/cashorder/${orderId.value}`).then(function(response){
        console.log(response.data);
        router.push(`/deliveryaddress/${orderId.value}`);
      }).catch(function(error){
        console.log(error);
      })
      
    }
  }
  </script>
    
<style scoped>
.checkoutBox {
  display: flex;
  max-width: 1000px;
  margin: 2rem auto;
  background-color: #fdfdfd;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
}

.checkout_left {
  flex: 0.6;
  margin-right: 1.5rem;
  padding: 1rem;
  background-color: #f8f8f8;
  border-radius: 8px;
  box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.1);
}

.checkout_left h3 {
  margin-bottom: 1.5rem;
}

.form-check {
  margin-bottom: 1rem;
}

.form-check-input {
  margin-right: 0.5rem;
}

.checkout_right {
  flex: 0.4;
  padding: 1rem;
  background-color: #f6f6f6;
  border-radius: 8px;
  box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.1);
}

.checkout_right h3 {
  margin-bottom: 1.5rem;
}

.details {
  display: grid;
  grid-template-columns: 2fr 1fr;
  padding: 0.5rem 0;
  border-bottom: 1px solid #ddd;
}

.detail_name {
  font-weight: bold;
}

.detail_quantity {
  text-align: right;
}

.checkout_button {
  margin-top: 1.5rem;
  text-align: center;
}

.checkout_button button {
  padding: 10px 20px;
  background-color: #ff6600;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.checkout_button button:hover {
  background-color: #e65500;
}
</style>