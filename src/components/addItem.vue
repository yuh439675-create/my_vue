<!-- eslint-disable -->
<template>
  <div id="d3">
    <div id="d1">
      <el-form label-width="100px">
    <el-form-item label="姓名" prop="name">
      <el-input v-model="name" style="width: 250px;" placeholder="请输入姓名"></el-input>
    </el-form-item>
    <el-form-item label="年龄" prop="age">
      <el-input v-model="age" style="width: 250px;" id="age" placeholder="请输入年龄"></el-input>
    </el-form-item>
    <el-form-item label="性别" prop="sex">
      <el-select v-model="sex" placeholder="请输入性别" style="width: 250px">
          <el-option v-for="item in leibies" :key="item.label" :label="item.value" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="班级" prop="class_">
      <el-input v-model="class_" style="width: 250px;" placeholder="请输入班级"></el-input>
    </el-form-item>
  </el-form>
  </div>
  <div id="d2">
    <el-button type="primary" @click="addData">提交</el-button>
    <el-button @click="resetForm">重置</el-button>
    <el-button @click="back">返回</el-button>
  </div>
  </div>
</template>



<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
const router = useRouter()
const leibies = ref([])

leibies.value = ([
  {
    'label':'1',
    'value':'男'
  },
  {
    'label':'2',
    'value':'女'
  }
])

var name = ref('')
var age = ref('')
var sex = ref('')
var class_ = ref('')

//新增数据提交表单对象
let form = ref({
  name: name,
  age: age,
  sex: sex,
  class_: class_,
});

// 重置
function resetForm(){
  name.value = ''
  age.value = ''
  sex.value = ''
  class_.value = ''
}

//提交表单
function addData() {
  axios.post('http://117.72.87.70:8081/api/add_user_yy/', form.value)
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

function back(){
  router.push('/about')
}

</script>
<style>

#d1{
  margin-top: 20px;
  text-align: center;

}

#d2{
  text-align: center;
  

}

#d3{
  text-align: center;
  
}

</style>