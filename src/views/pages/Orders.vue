<template>
    <!-- <div>依訂單狀態=
        <select name="" id="">
            <option value="">全部</option>
            <option value="">未付款</option>
            <option value="">已付款</option>
            <option value="">已取消</option>
        </select>
    </div> -->
  
    <div
      class="container text-center"
      style="border: 1px solid; max-width: 1100px"
    >
      <div class="row align-items-start">
        <div class="col col-toggle" @click="callOrders()">全部</div>
        <div class="col col-toggle" @click="callOrdersByStatus('未付款')">
          未付款
        </div>
        <div class="col col-toggle" @click="callOrdersByStatus('已付款')">
          已付款
        </div>
        <div class="col col-toggle" @click="callOrdersByStatus('已取消')">
          已取消
        </div>
        <div class="col col-toggle" @click="callOrdersByStatus('已退貨')">
          已退貨
        </div>
      </div>
    </div>
  
    <div class="order_table">
      <table>
        <thead>
          <tr>
            <th>訂單編號</th>
            <th>訂單日期</th>
            <th>訂單狀態</th>
            <th>訂單金額</th>
            <th>付款方式</th>
            <th>訂貨明細</th>
            <th>備註</th>
            <th>功能</th>
          </tr>
        </thead>
        <tbody v-for="order in orders" :key="order.orderId">
          <tr>
            <td>{{ order.orderId }}</td>
            <td>{{ order.orderTime }}</td>
            <td>{{ order.orderStatus }}</td>
            <td>{{ order.orderAmount }}</td>
            <td v-if="order.orderStatus === '未付款'">
              <button @click="gotopay(order.orderId)">去付款</button>
            </td>
            <td v-else>{{ order.paymentMethod }}</td>
            <td @click="callOrderDetails(order.orderId)" class="detail-toggle">
              訂貨明細
            </td>
            <td>{{ order.orderRemark }}</td>
            <td>
  
  
              
              <button
                v-if="order.orderStatus === '已付款'"
                @click="redirectToReturnDetail(order.orderId)"
                class="btn btn-return"
              >
                退貨
              </button>
              <button
                v-else-if="order.orderStatus != '已取消' && order.orderStatus != '已退貨'"
                @click="callCancel(order.orderId, order.orderStatus)"
                class="btn btn-cancel"
              >
                取消訂單
              </button>
              <!-- 新增配送詳情按鈕 -->
              <button v-if="order.orderStatus === '已付款' || order.orderStatus === '已退貨'" @click="viewDeliveryDetail(order.orderId)" class="btn btn-delivery">配送詳情</button>
            </td>
          </tr>
          <!-- 嵌套表格 -->
          <tr v-if="detailsOn && details.length > 0 && details.some((detail) => detail.orderId === order.orderId)">
            <td colspan="9" class="nested-table-container">
              <table class="nested-table">
                <thead>
                  <tr>
                    <th>食材名稱</th>
                    <th>食材單價</th>
                    <th>食材數量</th>
                    <th>金額</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="detail in details" :key="detail.orderDetailId">
                    <td>{{ detail.ingredientName }}</td>
                    <td>{{ detail.ingredientPrice }}</td>
                    <td>{{ detail.orderQuantity }}</td>
                    <td>{{ detail.orderDetailAmount }}</td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from "vue";
  import axiosapi from "@/plugins/axios.js";
  import { useRouter } from "vue-router";
  import useCustomerStore from "@/stores/customer.js";
  
  const router = useRouter();
  const customerStore = useCustomerStore();
  let orders = ref([]);
  
  
  
  
  
  
  const viewDeliveryDetail = (orderId) => {
    router.push({ name: 'deliveryDetail', params: { orderId: orderId.toString() } });
  };
  onMounted(function () {
    if (customerStore.isLoggedIn == false) {
      router.push("/login");
    }
    callOrders();
  });
  
  function redirectToReturnDetail(orderId) {
    router.push(`/return/order/detail/${customerStore.customerId}/${orderId}`);
  }
  
  // 用於取得所有訂單的函式
  function callOrders() {
    axiosapi
      .get(`/orders/showorders/${customerStore.customerId}`)
      .then(function (response) {
        orders.value = response.data.map((order) => {
          return {
            ...order,
            orderTime: order.orderTime.split(" ")[0], // 提取日期部分
          };
        });
      })
      .catch(function (error) {
        console.log(error);
      });
  }
  
  // 用於取消訂單的函式
  function callCancel(id, orderStatus) {
    let cancel = {
      customerId: customerStore.customerId,
      orderId: id,
    };
  
    if (orderStatus === "未付款") {
      axiosapi
        .put("/orders/cancel", cancel)
        .then(function (response) {
          console.log(response);
          callOrders(); // 刷新訂單列表
        })
        .catch(function (error) {
          console.log(error);
        });
    }
  }
  
  const details = ref([]);
  const detailsOn = ref(false);
  
  function callOrderDetails(id) {
    //先清空details內資料
    details.value = [];
    detailsOn.value = !detailsOn.value;
    console.log(detailsOn.value);
    axiosapi
      .get(`/orderDetail/order/${id}`)
      .then(function (response) {
        console.log(response);
        details.value = response.data.list;
        console.log(details.value);
      })
      .catch(function (error) {
        console.log(error);
      });
  }
  
  function gotopay(id) {
    router.push(`/checkout/${id}`);
  }
  
  function callOrdersByStatus(orderStatus) {
    const payload = {
      customerId: customerStore.customerId,
      status: orderStatus,
    };
    axiosapi
      .get("/orders/findstatus", { params: payload })
      .then(function (response) {
        orders.value = response.data.map((order) => {
          return {
            ...order,
            orderTime: order.orderTime.split(" ")[0], // 提取日期部分
          };
        }); // 更新訂單列表
        console.log(response);
      })
      .catch(function (error) {
        console.log(error);
      });
  }
  </script>
  
  <style scoped>
  /* 設置表格容器的寬度和顯示方式 */
  .order_table {
    max-width: 1100px; /* 設置最大寬度 */
    margin: 2rem auto; /* 自動對齊至頁面中央 */
    padding: 1.5rem; /* 增加內部空白 */
    box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.15); /* 添加柔和陰影效果 */
    border-radius: 12px; /* 更柔和的圓角效果 */
    background-color: #ffffff; /* 背景色設為白色 */
    overflow-x: auto; /* 當表格寬度超過容器時，允許橫向滾動 */
  }
  
  /* 設置表格樣式 */
  table {
    width: 100%; /* 表格寬度占滿容器 */
    border-collapse: collapse; /* 合併表格邊框 */
    font-family: Arial, sans-serif; /* 設置表格字體 */
    font-size: 14px; /* 字體大小 */
    color: #333; /* 字體顏色 */
  }
  
  /* 表頭樣式 */
  th {
    background-color: #3b5998; /* 背景色改為深藍色 */
    color: white; /* 字體顏色為白色 */
    padding: 14px 18px; /* 增加內部空白 */
    text-align: left; /* 文字左對齊 */
    font-weight: bold; /* 字體加粗 */
    border-bottom: 2px solid #ddd; /* 添加底部邊框 */
  }
  
  /* 表格行樣式 */
  td {
    padding: 14px 18px; /* 增加內部空白 */
    border-bottom: 1px solid #ddd; /* 行間添加邊框 */
    vertical-align: middle; /* 垂直置中 */
  }
  
  /* 間隔行的背景色 */
  tr:nth-child(even) {
    background-color: #f9f9f9; /* 偶數行背景色 */
  }
  
  /* 表格行的 hover 效果 */
  tr:hover {
    background-color: #e6f7ff; /* 鼠標懸停時改變行背景色 */
  }
  
  /* 按鈕樣式 */
  button {
    background-color: #ff6b6b; /* 背景色為柔和的紅色 */
    color: white; /* 字體顏色為白色 */
    border: none; /* 無邊框 */
    padding: 8px 20px; /* 增加內部空白 */
    border-radius: 6px; /* 圓角效果 */
    cursor: pointer; /* 鼠標樣式 */
    transition: background-color 0.3s; /* 漸變效果 */
  }
  
  /* 按鈕的 hover 效果 */
  button:hover {
    background-color: #d64545; /* 鼠標懸停時改變按鈕背景色 */
  }
  
  /* 設置嵌套表格容器的樣式 */
  .nested-table-container {
    padding: 12px; /* 增加內部空白 */
    background-color: #f1f1f1; /* 淺色背景 */
    border-radius: 10px; /* 圓角效果 */
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.05); /* 添加陰影效果 */
  }
  
  /* 嵌套表格樣式 */
  .nested-table {
    width: 100%; /* 嵌套表格寬度占滿容器 */
    border-collapse: collapse; /* 合併表格邊框 */
  }
  
  .nested-table th {
    background-color: #3b5998; /* 背景色與主表格一致 */
    color: white; /* 字體顏色為白色 */
    padding: 10px 14px; /* 增加內部空白 */
    text-align: left; /* 文字左對齊 */
    font-weight: bold; /* 字體加粗 */
  }
  
  .nested-table td {
    padding: 10px 14px; /* 增加內部空白 */
    border-bottom: 1px solid #ddd; /* 行間添加邊框 */
  }
  
  /* 設置 "訂貨明細" 的指標樣式 */
  .detail-toggle {
    cursor: pointer;
    color: #3498db; /* 文字顏色設置為藍色 */
    transition: color 0.3s; /* 文字顏色漸變效果 */
  }
  
  .detail-toggle:hover {
    text-decoration: underline; /* 懸停時顯示下劃線 */
    color: #2980b9; /* 懸停時顏色更深 */
  }
  
  /* 切換欄位的樣式 */
  .col-toggle {
    cursor: pointer;
    color: #3b5998; /* 文字顏色設置為藍色 */
    border: 1px solid #3b5998; /* 添加邊框 */
    padding: 8px 12px; /* 增加內部空白 */
    border-radius: 5px; /* 圓角效果 */
    transition: all 0.3s; /* 漸變效果 */
  }
  
  .col-toggle:hover {
    text-decoration: underline; /* 懸停時顯示下劃線 */
    background-color: #3b5998; /* 背景色改變 */
    color: white; /* 字體顏色改為白色 */
  }
  
  .btn-delivery {
    background-color: #17a2b8;
    color: white;
    margin-left: 5px;
  }
  
  .btn-delivery:hover {
    background-color: #138496;
  }
  </style>
  