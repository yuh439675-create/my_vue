<template>
  <el-card style="max-width: 480px;margin-left: 330px;height: 400px;" class="a3">
    <template #header style="height: 200px;width: 200px; background-color: aqua;">
      
      <span style="color: blue; font-size: 25px;" id="s1">忘记密码</span>

    </template>
    <br>
    &emsp; &emsp; 
    <label for="123">账号：</label>
    <el-input v-model="username" placeholder="请输入要修改的账号" style="width: 200px;" id="inp1"></el-input><br><br>

      &emsp; &emsp; 
    <label for="123">密码：</label>
    <el-input v-model="password" placeholder="请输入新密码" style="width: 200px;" id="inp1"></el-input><br><br>

      &ensp; 
    <label for="123">确认密码：</label>
    <el-input v-model="new_password" placeholder="请再次确认密码" style="width: 200px;" id="inp1"></el-input><br><br>

    <!-- 提交 -->
    <el-button type="primary" @click="tijiao">提交</el-button>
    <!-- 取消 -->&emsp;
    <el-button type="warning" @click="quxiao">取消</el-button>
    
  </el-card>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import axios from 'axios';
import { User, Lock, Hide } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';

// import { Message } from 'element-ui'
var email = ref('')
let username = ref('')
let password = ref('')
let new_password = ref('')
var router = useRouter()
let dialogFormVisible = ref(false)
let flag = ref(false)
let loginto = ref()

var from = ref({
  username: username,
  password: password,
  new_password: new_password
})

onMounted(() => {

});

// 在组件卸载前执行的操作
onUnmounted(() => {

});

function tijiao(){
  axios.post('http://117.72.87.70:8081/api/update_password/',from.value).then(
    res =>{
      if (res.data.code != 200){
        alert(res.data.msg)
        
      }
      else
      {
        alert(res.data.msg)
        router.push('/login')
      }
    }
  )
  .catch(err =>{console.error(err)})
}

function quxiao(){
  alert('取消后将自动返回登录页！')
  router.push('/login')
}

</script>
<style>

.a3{
    margin-top: 150px;
}

#s1{
  display: block;
  text-align: center;
}

#inp1{
  font-size: 12px;
  display:block;
}

</style>