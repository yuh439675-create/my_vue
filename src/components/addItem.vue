<!-- eslint-disable -->
<template>
  <el-form label-width="100px">
    <el-form-item label="姓名" prop="name">
      <el-input v-model="name" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item label="年龄" prop="age">
      <el-input v-model="age" style="width: 500px;" id="age"></el-input>
    </el-form-item>
    <el-form-item label="班级" prop="gender">
      <el-input v-model="gender" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item label="性别" prop="class_id">
      <el-input v-model="class_id" style="width: 500px;"></el-input>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="addData">提交</el-button>
      <el-button @click="resetForm">重置</el-button>
    </el-form-item>
  </el-form>
</template>



<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
const router = useRouter()


var name = ref('')
var age = ref('')
var gender = ref('')
var class_id = ref('')

//新增数据提交表单对象
let form = ref({
  name: name,
  age: age,
  gender: gender,
  class_id: class_id,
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


//提交表单
function addData() {
  axios.post('http://127.0.0.1:8000/add_student/', form.value)
    .then(res => {
      if (res.data.code == 200){
        router.push('/about');
      }else{
        alert(res.data.msg)
      }
    })
    .catch(err => {
      console.error(err);
    })
}

</script>