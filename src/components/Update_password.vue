<template>
  <!-- 动态背景容器（父容器） -->
  <div class="full-bg" :style="backgroundStyle">
    <!-- 登录框容器（未设置宽高，靠内容撑开） -->
    <div class="login-wrapper">
      <div class="login-box">
        <h2 style="text-align: center;">忘记密码</h2>
        <label for="123">账号：</label>
        <el-input v-model="username" placeholder="请输入要修改的账号" style="width: 230px;" id="inp1"></el-input><br><br>
        <label for="123">密码：</label>
        <el-input v-model="password" placeholder="请输入新密码" style="width: 230px;" id="inp1"></el-input><br><br>
        <label for="123">确认密码：</label>
        <el-input v-model="new_password" placeholder="请再次确认密码" style="width: 200px;" id="inp1"></el-input><br><br>
        <div id="bu1">
          <!-- 提交 -->
        <el-button type="primary" @click="tijiao">提交</el-button>
        <!-- 取消 -->&emsp;
        <el-button type="warning" @click="quxiao">取消</el-button>
        </div>
      </div>
    </div>
  </div>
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
  router.push('/login')
}


// 动态背景图相关代码保持不变
const backgroundUrl = ref('')
const backgroundStyle = ref({
  backgroundImage: 'url()',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
})

onMounted(() => {

  backgroundUrl.value = ''
 
  backgroundStyle.value.backgroundImage = `url(${backgroundUrl.value})`
})

function wj1(){
  router.push('./Update_password')
  }

function zc1(){
  router.push('./Register_username')
}


</script>

<style scoped>
/* 样式保持不变 */
.full-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
      -ms-flex-pack: center;
          justify-content: center;
  -webkit-box-align: center;
      -ms-flex-align: center;
          align-items: center;
}

.login-wrapper {
  padding: 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 6px;
}

.login-box {
  width: 280px;
  max-width: 90vw;
  padding: 25px;
}

#form-item {
  margin-bottom: 15px;
}
#form-item input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  -webkit-box-sizing: border-box;
          box-sizing: border-box;
}
.login-btn {
  width: 100%;
  padding: 10px;
  background: #4285f4;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

@media screen and (max-width: 320px) {
  .login-box {
    width: 240px;
    padding: 15px;
  }
}

#bu1{
  text-align: center;
}

</style>
