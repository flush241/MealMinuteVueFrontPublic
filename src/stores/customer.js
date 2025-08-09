import { defineStore } from "pinia";
import { ref } from "vue";

    const customer= defineStore('customer',function(){
    const token = ref("");
    function setToken(data){
        token.value = data;
    }

    const email = ref("");
    function setEmail(data){
        email.value = data;
    }

    const password = ref("");
    function setPassword(data){
        password.value = data;
    }

    const customerId = ref("");
    function setCustomerId(data){
        customerId.value = data;
    }

    const customerName = ref("");
    function setCustomerName(data){
        customerName.value = data;
    }

    const isLoggedIn = ref(false);
    function setLoggedin(data){
        isLoggedIn.value = data;
    }

    return{
        token,setToken,
        email,setEmail,
        password,setPassword,
        customerId,setCustomerId,
        customerName,setCustomerName,
        isLoggedIn,setLoggedin,
    }
},{
    persist: {
        storage: sessionStorage,
        paths: ["token", "email", "password", "customerId", "customerName","isLoggedIn"]
    }
});

export default customer;
