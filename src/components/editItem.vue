<!-- eslint-disable -->
<template>
  <el-form label-width="100px">
    <el-form-item label="产品名称" prop="product_name">
      <el-input v-model="product_name" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item label="数量" prop="quantity">
      <el-input v-model="quantity" style="width: 500px;" id="age"></el-input>
    </el-form-item>
    <el-form-item label="单价" prop="price">
      <el-input v-model="price" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item label="客户id" prop="customer_id">
      <el-input v-model="customer_id" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item label="订单时间" prop="order_date">
      <el-input v-model="order_date" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item label="订单状态" prop="status">
      <el-input v-model="status" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="updateData" id="tj">提交</el-button>
      <el-button @click="resetForm">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
const router = useRouter()

var product_name = ref('')
var quantity = ref('')
var price = ref('')
var customer_id = ref('')
var order_date = ref('')
var status = ref('')

let updateId = ref('')

//新增数据提交表单对象
let form = ref({
  product_name: product_name,
  quantity: quantity,
  price: price,
  customer_id: customer_id,
  order_date: order_date,
  status: status,
});

const moduleName = ref([
  { value: '用户', label: '用户' },
  { value: '订单', label: '订单' },
  { value: '商品', label: '商品' },
  { value: '后台运营', label: '后台运营' },
]);
const projects = ref([
  { value: '电商', label: '电商' },
  { value: '贷款', label: '贷款' },
  { value: '直播', label: '直播' },
  { value: '游戏', label: '游戏' },
]);

// 页面数据展示
onMounted(() => {
  const route = useRoute();
  updateId.value = route.params.id
  search()
});


//搜索(回显数据)
function search() {
  axios.get('http://127.0.0.1:8000/huixian/' + updateId.value)
    .then(response => {
      product_name.value = response.data.product_name
      quantity.value = response.data.quantity
      price.value = response.data.price
      customer_id.value = response.data.customer_id
      order_date.value = response.data.order_date
      status.value = response.data.status
    })
    .catch(error => {
      console.error("Error fetching data:", error); // 请求失败时打印错误信息
    });
}


//更新表单
function updateData() {
  axios.put('http://127.0.0.1:8000/updata_orders/' + updateId.value, form.value,{
    headers: {
      "TOKEN": localStorage.getItem("Token")
    }
  })
    .then(res => {
      console.log(res)
      router.push('/about');
    })
    .catch(err => {
      console.error(err);
    })
}


</script>