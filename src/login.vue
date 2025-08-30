<template>
  <!-- 动态背景容器（父容器） -->
  <div class="full-bg" :style="backgroundStyle">
    <!-- 登录框容器（未设置宽高，靠内容撑开） -->
    <div class="login-wrapper">
      <div class="login-box">
        <h2 style="text-align: center;">系统登录</h2>
        <!-- 移除form的默认提交行为干扰 -->
        <form @submit.prevent>
          <div id="form-item">
            <input type="text" placeholder="请输入用户名" v-model="email">
          </div>
          <div id="form-item">
            <input type="password" placeholder="请输入密码" v-model="password">
          </div>
          <el-checkbox v-model="checked1" label="勾选协议" size="large"/>
          <button type="button" class="login-btn" @click="login()">登录</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios';
import { useRouter } from 'vue-router';

const email = ref('')
const password = ref('')
const checked1 = ref(false)
const router = useRouter()

// 问题1：之前直接绑定了ref对象而非其值，导致传递的数据格式错误
// 修复：直接使用原始响应式变量或正确获取.value
const login = () => {
  // 先做基础验证
  if (!email.value || !password.value) {
    alert('请输入账号和密码')
    return
  }
  
  if (!checked1.value) {
    alert('请先同意协议！')
    return
  }

  // 问题2：之前from对象结构错误，现在直接传递正确格式的数据
  axios.post('http://117.72.87.70:8081/api/add_login/', {
    email: email.value,  // 正确获取输入值
    password: password.value  // 正确获取输入值
  })
  .then(res => {
    if (res.data.code != 200) {
      alert(res.data.msg)
    } else {
      router.replace('/menu').then(() => {
      console.log('跳转成功') // 确认是否进入这里
    }).catch(err => {
      console.error('跳转失败原因：', err) // 关键：捕获跳转错误
    })
    }
  })
  .catch(err => {
    console.error('接口调用错误：', err);
    alert('网络错误，请稍后重试')
  })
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
  backgroundUrl.value = 'https://cdn.pixabay.com/photo/2021/10/11/17/54/technology-6701504_1280.jpg'
  backgroundStyle.value.backgroundImage = `url(${backgroundUrl.value})`
})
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
</style>
