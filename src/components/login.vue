<template>
  <div id="di2">
    <label for="" class="upload-btn" @click="shuaxin1">快速刷新页面</label>
  </div>
  <!-- 动态背景容器（父容器） -->
   <div id="di1">
      <label class="upload-btn">
        更换背景图片
        <input 
          type="file" 
          accept="image/*" 
          @change="handleImageUpload"
          class="file-input"
        >
      </label>
   </div>

  <div class="full-bg" :style="backgroundStyle">
    <!-- 登录框容器（未设置宽高，靠内容撑开） -->
    <div class="login-wrapper">
      <div class="login-box">
        <h2 style="text-align: center;">系统登录</h2>
        <!-- 移除form的默认提交行为干扰 -->
    <!-- <span class="a2" id="yhm">用户名:2824262801@qq.com</span><br>
    <span class="a2">密码:123456</span><br> -->
    <el-input :prefix-icon="User" v-model="email" style="width: 240px;height: 40px;" placeholder="请输入登录账号"
      class="a1" id="email"/><br><br>
    <el-input :prefix-icon="Lock" show-password v-model="password" style="width: 240px;height: 40px;" placeholder="请输入密码"
      class="a5" id="password"/><br>
    <el-checkbox v-model="checked1" label="勾选协议" size="large" checked id="xy1"/>
    <label @click="wj1" id="wj2">忘记密码？</label>
    <label @click="zc1" id="zc2">没有账号</label>
    <br>
    <el-button type="primary" style="width: 280px;height: 40px; margin-top: 15px;" round
      @click="login()" id="dl">立即登录</el-button>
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
      router.replace('/about').then(() => {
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

function background_image(){
  axios.get('http://117.72.87.70:8081/api/get_background/', {headers:{
    'Content-Type': 'nultipart/form-data'
  }})
  .then(res => {
    if (res.data.code == 200) {
      backgroundUrl.value = res.data.data.image_url
      backgroundStyle.value.backgroundImage = `url(${backgroundUrl.value})`
    }
  })
  .catch(err => {
    console.error('接口调用错误：', err);
    alert('网络错误，请稍后重试')
  })
}
  
function handleImageUpload(data){
  const selectedFile = data.target.files[0];
  // NEW 一个对像
  const formData = new FormData();
  // 对香存取 请求体 数据
  formData.append('image', selectedFile);
  // 链接后端接口
  axios.post('http://117.72.87.70:8081/api/background_image/', formData)
  .then(res => {
    if (res.data.code != 200 ){
      alert(res.data.cat)
      return
    }
    else
    {
      background_image()
    }
  })
  .catch(err => {
    console.error('接口调用错误：', err);
    alert('网络错误，请稍后重试')
  })
  
  

  const fileInfo = `
    文件名：${selectedFile.name}
    文件大小：${(selectedFile.size / 1024).toFixed(2)} KB  // 转换为KB便于阅读
    文件类型：${selectedFile.type}  // 如 image/jpeg、image/png
    最后修改时间：${selectedFile.lastModifiedDate.toLocaleString()}
  `;
  
}

// 启动页面就调用
onMounted(() => {
  background_image()
})

function wj1(){
  router.push('./Update_password')
  }

function zc1(){
  router.push('./Register_username')
}

function shuaxin1(){
  location.reload()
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

#di1{
  text-align: center;
}
#di2{
  text-align: center;
}

/* 隐藏原生文件输入框 */
.file-input {
  display: none;  /* 关键：隐藏默认的文件选择框 */
}

/* 自定义按钮样式 */
.upload-btn {
  margin-top: 20px;
  display: inline-block;
  padding: 10px 20px;
  background-color: #42b983;  /* 绿色背景 */
  color: white;               /* 白色文字 */
  border-radius: 4px;         /* 圆角 */
  cursor: pointer;            /* 鼠标悬停时显示手型 */
  transition: background-color 0.3s;  /*  hover 过渡效果 */
}

.upload-btn:hover {
  background-color: #359e75;  /*  hover 时加深颜色 */
}

</style>
