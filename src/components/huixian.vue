<!-- eslint-disable -->
<template>
  <el-form label-width="100px">
    <el-form-item label="测试模块" prop="report_name">
      <el-input v-model="report_name" style="width: 500px;" disabled></el-input>
    </el-form-item>
    <el-form-item label="用例标题" prop="project_name">
      <el-input v-model="project_name" style="width: 500px;" disabled></el-input>
    </el-form-item>
    <el-form-item label="前提条件" prop="plan_name">
      <el-input v-model="plan_name" style="width: 500px;" disabled></el-input>
    </el-form-item>
    <el-form-item label="预期结果" prop="report_desc">
      <el-input v-model="report_desc" style="width: 500px;" disabled></el-input>
    </el-form-item>
    <el-form-item label="用例编号" prop="user_id">
      <el-input v-model="user_id" style="width: 500px;" disabled></el-input>
    </el-form-item>
    <!-- <el-form-item>
      <el-button type="primary" @click="updateData">提交</el-button>
      <el-button @click="resetForm">重置</el-button>
    </el-form-item> -->
  </el-form>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
const router = useRouter()

var report_name = ref('')
var project_name = ref('')
var plan_name = ref('')
var report_desc = ref('')
var user_id = ref('')

let updateId = ref('')

//新增数据提交表单对象
let form = ref({
  report_name: report_name,
  project_name: project_name,
  plan_name: plan_name,
  report_desc: report_desc,
  user_id: user_id
});




// 搜索(回显数据)
function search() {
  axios.get('http://117.72.87.70:8081/edit_report/huixian/' + updateId.value)
    .then(response => {
      report_name.value = response.data.report_name
      project_name.value = response.data.project_name
      plan_name.value = response.data.plan_name
      report_desc.value = response.data.report_desc
      user_id.value = response.data.user_id

    })
    .catch(error => {
      console.error("Error fetching data:", error); // 请求失败时打印错误信息
    });
}
// 更新表单
function updateData() {
  axios.put('http://117.72.87.70:8081/product/update_order/' + updateId.value, form.value)
    .then(res => {
      console.log(res)
      router.push('/about');
    })
    .catch(err => {
      console.error(err);
    })
}


</script>