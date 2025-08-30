<template>
  <el-card style="max-width: 480px;margin-left: 330px;height: 400px;" class="a3">
    <template #header style="height: 200px;width: 200px; background-color: aqua;">

      <span style="color: blue; font-size: 25px;">登录后管</span>

    </template>
    <span class="a2" id="yhm">用户名:2824262801@qq.com</span>
    <span class="a2">密码:123456</span><br>

    <el-input :prefix-icon="User" v-model="email" style="width: 240px;height: 40px;" placeholder="请输入登录账号"
      class="a1" id="email"/><br>
    <el-input :prefix-icon="Lock" show-password v-model="password" style="width: 240px;height: 40px;" placeholder="请输入密码"
      class="a5" id="password"/><br>
    <el-checkbox v-model="checked1" label="勾选协议" size="large" checked id="xy1"/>
    <label @click="wj1" id="wj2">忘记密码？</label>
    <label @click="zc1" id="zc2">没有账号</label>
    <br>
    <el-button type="primary" style="width: 280px;height: 40px; margin-top: 15px;" round
      @click="login()" id="dl">立即登录</el-button>
  </el-card>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import axios from 'axios';
import { User, Lock, Hide } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';

// import { Message } from 'element-ui'
var email = ref('')
let checked1 = ref(false)
var password = ref('')
var router = useRouter()
let dialogFormVisible = ref(false)
let flag = ref(false)
let loginto = ref()

var from = ref({
  email: email,
  password: password
})

onMounted(() => {

});

// 在组件卸载前执行的操作
onUnmounted(() => {

});


function login() {
    axios.post('http://117.72.87.70:8081/api/add_login/', from.value)
      .then(res => {
        if (res.data.code != 200) {
          alert(res.data.msg)
        } else {
          // console.log("看看res.data信息:", res.data)
          // console.log("看看token信息:", res.data.access_token)
          // console.log("看看页码信息:", res.data.page.pagepage)
          // console.log("看看每页数据信息:", res.data.page.pagesize)
          if (checked1.value == false){
            alert('请先同意协议！')
          }
          else
          {
            router.push('/about')
          }
          localStorage.setItem('Token', res.data.token)
        }
      })
      .catch(err => {
        console.error(err);
      })
  }

function wj1(){
  router.push('./Update_password')
  }

function zc1(){
  router.push('./Register_username')
}


</script>
<style>
.a6 {
  width: 1660px;
  height: 500px;
  background-color: aqua;
}

.a1 {
  margin-top: 20px;


}

.a2 {

  font-size: 14px;
  color: #7ea5bf;

}

#wj2{
  color: sandybrown;
}

#zc2{
  color: aqua;
}

.a3 {
  text-align: center;
  margin-top: 200px;


}

.a5 {
  margin-bottom: 20px;
  margin-top: 20px;
}

.a4 {
  margin-left: 120px;
}


</style>