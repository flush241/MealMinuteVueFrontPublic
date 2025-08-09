<template>
    付款完成，稍等跳轉...
</template>

<script setup>
///orders/updatecheckoutedorder/{oid}
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
import axiosapi from '@/plugins/axios.js';
import useCustomerStore from '@/stores/customer.js';
import Swal from 'sweetalert2';
const customerStore = useCustomerStore();
const route = useRoute();
const router = useRouter();
const orderId = ref(0);
orderId.value = route.params.oid;
const transactionId = route.query.transactionId;


onMounted(function () {
    axiosapi.get(`/orders/showorder/${orderId.value}`).then(function (response) {
        if (response.data === '' || customerStore.customerId != response.data.list[0].customerId) {
            router.push("/");
            return;
        }
    }).catch(function (error) {
        console.log(error);
        router.push("/");
        return;
    })

    const confirmRequest = {
        transactionId: transactionId,
        orderId: orderId.value
    }
    axiosapi.post("/linepay/confirm", confirmRequest).then(function (response) {
        console.log(response.data);
        if (response.data.returnCode === '0000') {
            axiosapi.put("/orders/linepayorder", confirmRequest).then(function (response) {
                console.log(response.data)
                if (response.data !== '' || response.data !== null) {
                    console.log(response.data);
                    Swal.fire({
                        text: '付款完成，稍等跳轉...',
                        icon: 'success',
                        allowOutsideClick: true,
                        confirmButtonText: '確認'
                    }).then((result) => {
                        if (result.isConfirmed) {
                            router.push(`/deliveryaddress/${orderId.value}`);
                        }
                    });
                } else {
                    Swal.fire({
                        text: '付款失敗，稍等跳轉...',
                        icon: 'error',
                        allowOutsideClick: true,
                        confirmButtonText: '確認'
                    })
                    router.push(`/checkout/${orderId.value}`);
                }
            }).catch(function (error) {
                console.log(error);
                router.push(`/checkout/${orderId.value}`);
            })
        }
    })

})
</script>

<style></style>