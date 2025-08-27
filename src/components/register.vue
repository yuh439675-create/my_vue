<!-- eslint-disable -->
<template>
    <el-form label-width="100px" :model="form" >
      <el-form-item label="账号"  prop="username"
      :rules="[
        { required: true, message: '账号必填' },
      ]"
    >
        <el-input v-model="username" style="width: 500px;"></el-input>
      </el-form-item>

      <el-form-item label="密码"  prop="password"
      :rules="[
        { required: true, message: '密码必填' },
      ]"
    >
        <el-input v-model="password" style="width: 500px;"></el-input>
      </el-form-item>

      <!-- <el-form-item label="描述" required  prop="des">
        <el-input type="textarea" v-model="des" style="width: 500px;"></el-input>
      </el-form-item> -->

      <!-- <el-form-item label="所属项目" required prop="group">
        <el-select v-model="group" placeholder="请选择" style="width: 200px;">
          <el-option v-for="item in projects" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </el-form-item> -->

      <el-form-item>
      <el-button type="primary" @click="addData">提交</el-button>
      <el-button @click="resetForm">重置</el-button>
    </el-form-item>
    </el-form>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import axios from 'axios';
  import { useRouter} from 'vue-router';
  const router =useRouter()
  
  
  var username=ref('')
  var password=ref('')


    //新增数据提交表单对象
  var form= ref({
    username:username,
    password: password
    
  })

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
 function addData(){
    axios.post('http://localhost:8000/edit_report/zc_login/',form.value)
  .then(res => {
    alert('注册成功');
    router.push('/login');
  })
  .catch(err => {
    console.error(err); 
  })
}

  </script>