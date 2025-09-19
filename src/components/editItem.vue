<!-- eslint-disable -->
<template>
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
    <el-button type="primary" @click="UpData">提交</el-button>
    <el-button @click="resetForm">重置</el-button>
        <el-button @click="black">返回</el-button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
const router = useRouter()

var name = ref('')
var age = ref('')
var sex = ref('')
var class_ = ref('')
var order_date = ref('')
var status = ref('')
const leibies = ref([])
let updateId = ref('')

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

//新增数据提交表单对象
let form = ref({
  name: name,
  sex: sex,
  age: age,
  class_: class_,
});


// 页面数据展示
onMounted(() => {
  const route = useRoute();
  updateId.value = route.params.id
  search()
});


//搜索(回显数据)
function search() {
  axios.get('http://117.72.87.70:8081/api/huixian_yy/' + updateId.value)
    .then(response => {
      name.value = response.data.name
      sex.value = response.data.sex
      age.value = response.data.age
      class_.value = response.data.class_
    })
    .catch(error => {
      console.error("Error fetching data:", error); // 请求失败时打印错误信息
    });
}


//更新表单
function UpData() {
  axios.put('http://117.72.87.70:8081/api/update_user_yy/' + updateId.value, form.value,
  // {
  //   headers: {
  //     "TOKEN": localStorage.getItem("Token")
  //   }
  // }
)
    .then(res => {
      console.log(res)
      router.push('/about');
    })
    .catch(err => {
      console.error(err);
    })
}

// 重置 //
function resetForm(){
  name.value = ''
  sex.value = ''
  age.value = ''
  class_.value = ''
}

// 返回 //
function black(){
  router.push('/about')
}
 
</script>
<style>

#d1{
  margin-top: 20px;
}

#d2{
  text-align: center;
}

</style>