<template>

    <button @click="returnOrderStatus">123</button>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axiosapi from '@/plugins/axios.js';
import useCustomerStore from '@/stores/customer.js';

const route = useRoute();
const customer = useCustomerStore();

const orderId = route.params.orderId;

function returnOrderStatus() {
    let request = {
        customerId: customer.customerId,
        orderId: orderId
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
                if (paymentMethod === 'LINEPAY') {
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

<style></style>