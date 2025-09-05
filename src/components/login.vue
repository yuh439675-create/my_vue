<template>
  <!-- 动态背景容器（父容器） -->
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

onMounted(() => {
  backgroundUrl.value = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAlAMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAABQQGAQMHAgj/xAA/EAACAQMCAwcBBQYEBQUAAAABAgMABBEFIRIxQQYTIlFhcYGRBxQyUqEVI2JywdFCQ4LwFjOxwuE0Y5KT0v/EABoBAQADAQEBAAAAAAAAAAAAAAACAwQBBQb/xAAiEQADAAIDAAICAwAAAAAAAAAAAQIDERIhMQQTImEFFFH/2gAMAwEAAhEDEQA/AOv6noem6sB+0bKGdgMB2XxAejcxVJ177O3gV7jQJWkHNrWd8kj+F/P0b6iukVgjPOouFXpJU14fPzI6SyJLG8ckbcDRupDKeoI86O6M4ZEt5Lg9Y4ojIfoAa6l287NQ6nbff4JBb30ZVO8xkSKWA4WHU77Hp7GrHpWm2ulWUdpZxCOJBj1Y9ST1J86oWDsu+7rwrHYXT5b/AEBZddE1ye8dYYbsN+7RTgZDDJJIJycnBGKtFpplpZztNbQ927IEIDHAUbgAch8VMxUW7vBblI0RpZ5M8ES8zjmfQDzrQlpFDe2SqK8Qs7RKZVVXI8Sq3EAffAz9K9104FFFFAFaLy0hvYTDcxrJESCVPmDkfqBW+igK3qtjFYAvp2kiN+ElLm0UB1fcgMo3ZcgZ58xt1CrW/tAt7ZRBpls812V8ZmBjSFuqnPiLDyA6bkVeCNq412ztbyDtNf3N3avDHeTcUD5BV1VETbHXw5wd96ryU5naJ40nWmQNT1jU9XYjVbySZGJxEp4IseXCNj85qD3arGFQKijlgbCvRAIweVNOzWg3vaC5MUB7mCJsT3LLkJ6KOrH9OZ6ZxrlkZrfGEKlbIC8LM7bCNFLMT5ADc/FN7Psdrt9ErLpbRhTmNrpxEV3yCObA/FdU0Ds9puhQcFhABI3/ADJ2PFJIfVv6DYdBTbHlWmMCXbM9Zm+kKuzlpqFnotrb6vcLPeIpDujEjGTgZOCcDAyRviim1FXaKthWi9uEtLSa5kzwRRs7Y8gM1vPKlV+G1G5fTlJS3EebphzYNnCDyzg5PQcueR04FrpzXCxXOqM8sxw4h4j3UJ5gBepB6nJzuMU0HrQNhWq6uI7W2luJjiOJC7nyAGTQG6l1jiXU9Rkb8UbpCv8ALwK//VzUV9bncYt9OmVvO4dFA+FJP6VFsbqTTrqWa8mMsVwQZpMYET4wDjouBj0xkncmofZO9bJ/XWt6LLWDyoU5GRuKDyqZAW2V5FBYPPeXCpGJ5F45GwB+8IUZPwKZZFIdX0nTYZJdSma4QtjjijmYJMc7KUzg5P1J9TUKCO9W2ijm1G78KAFEKKBty4gucfNQvIp9Jxjq/C15FZqu6ffrpmYb2R/upJaK4di/Bncq7HcehO2NtsDL6KaOZA8Tq6tyKsCD812aVLaOVLl6ZspVr+g2evQwQ33ecEMvegRvwknhIxnnjB6U1FYNSInLu1XYqeyuJbrTFRNMVFZ+OYs8XRiA3MY3xmrz2WtYtP0safCqgWjtEzAY7wjfjP8AE2QT6k1rm1ie4JNlaRSQZIDzycPeAHGQADt74zWnSNSMOptaXC8DXTtImTnxYyQD/iGAegIxg9Ca54J6RY1etvwsdFAoqwrCiiigIWp36WNvxEccr+GKIHd28v7noKV9ncx3t7FK/eTSLHPJIOTMcg+w8Ow8vapmo6SZ7kXls6JchOA8a8Suuc48xv1HyDXjs5E4trmS4VBdPcyCUK3EBwnhUZIG3CAeXX1qH5cv0T/Hj+xv0qtajcXd9PcWjiOGKCQeDJZpORUk7YU+Q54IzzqynlVcuiJNcunj/CsMUTH+MF2x8Bl+tcyvUEsSTtbKpqHZfWtScvddrr6LO/d2cYhRfbmfqTRp/ZfXNNkDWvau7uFH+VfwrKje+4P0NWeH75fM40+KPu0JU3EzEJkcwoG7YPsPU0Tw6lYqZbqKGeEDLvbcXEg8+A5yPY59DWfjk1vRfvHvQWy3Noii0ue5AG8WOOP4B3A9iK3m91Qrj7xajzIt2P8A314RldFdCGVhlWByCK9VX9trrZZ9MPvQs1Sz1G6RTaal3dzn/wBTcRCUoOvAgwqn1wfmq7L2I1OaTvJu2etcY/Kyqv0G1XG4njtoWmmYhF8hknPIAcySdgBzNENrrE6d4tva2ybcKzyEuR6hRhT8mpS7rwjaxz6KdE0zVtMcpd62+o2//vwASL7MpGfkGm2ndzp+q8YjSKO7QRuVAA7wElc++SM+w8q8CSaGdbe/txBMwJjKvxJJ/K2Bv6EA+/OtrokqmORQyHYq24NOVRXZ1zNz0WOvEwJjYDYlTg0v7Os76YheR5CJJFy5yQA5AGeuAOtMzvW1PaMD6ZVNNx9whXkY0EbqeasuxB9iK93MRfu5YgnfwP3kJbo2CPoQSD6E02vNHjnma4gka3nb8TpuH/mU7H32Prjalt5Z6jbIha5tG45UjBELcR4mA5cXQZPxWV4aVbRrWaXOqHOnX8N9GWjJWRdpIn2eM+RH9eR6VMqFYadHZBmVjJM+O8lf8TY5DyAHkP6mptal+zK9b6CiiiunDB5Uv0z95cX86jEb3HCoHUoArH6gj4FMDypZZt901Geyf8E5a4g9ckd4Phjn/X6UAzPKqjrwfTP2j3BOJLaW6h6lHAPF+pBHuat3SqzNP971md5I2QW8YjjV1wXVicv7ErgfynzFVZdcS3Fvl0NJ1ey0CVdJjDSwWp+7J0JC+H+lfM79s9c1DtrZX2lrcWd4ZI4mto5nYSvnDcSnz6jFfQlheXOlQi2NvJd2ibRGJh3ka/lIYgMB0IOcdDzMeVbaW8ku9N0OCxvZBiTUJoIhKAefDw5JPvge/KpLJOt7OPFW9aPWmALFPGv4I7mVEA5KA58I9Acj4qXWq3hjtoEgiHgQYGTkn1J6nrW2sFd0b5WpSNMarLrunxS7xqsswHnIoUL+jufjPSkv2s9sG7LWdvCYrvgvYplWa1k4HSQAcO56bknrtTq5haURvC/dzwuJIZMZ4WwRuOoIJBHka16tJYazp5sO0Why3CZB4UUSoW81III9yBWrBa46MmeK5bOZ/Zh2u1rXdN1Wz1m4e8+5dzcW1xLu6OZAOHi68WcfJ6GurEYPtSbStGsrGFYNN0yLTbFZBL3AIaSZx+FpCCeXQZPQ9MU56mqs9Kn0XYJcrs96KZV1S4jiObYpxyg/4ZDjGPcAkj2PWn9J+zuO6vM/j+9vxfRcfpim+RWqOpRkyPdMzSzVwY3tLs+KO3mHEn83g4h6ji+hNMsgjnS3UGN3MmnQ88pJO35EByB7sVwPTJqZAZDlWawOVZoAooooApVfypZ6tbXVy4S3MEkXeNsqMWQ7npnHM7bU1rBGaA8xSJLCkkTK6OoZWU5DA8iDSDVnQa7EMjjNocjO7Di2+m/1qRa3f7KtEtLyCdEtxwLMkZaMoNgxYctsZzjkeleu0hU2UKeHvXuYhFnnniBOP9Ib4zUMi3LRPG9UiLSztJqv7E0ebUTBLNHAVMqxAF1j4hxMAdiQMnfbbemda5y4iJiUO23hPUZ3+cZrz56Z6FeHA+1Hbi7l1e4uOz2vaqlkQDEty6g5xvsBjGa6d9lnaDUu0XZxrnVkzLFMYknC8ImAAOccs7kZH9686vY9iLG8R9X0W1huZQZBx2ueLzPhyDvUlu3HZ2zhWO2MrIgwscMBAA9M4FaLtNaSKsWK09vwtdFIezHaL/iL7xNBb9zBCwTDuC5OM522HtT6szWi8K1NEtze2lrIxEUrMXAOC/CuQufff1x5ZrbW3QYYZZrq5kAa6jlMa8XONMDAA6ZBznrn0q7DPKinPWpGtra29pF3drBFDHnPDEgUZ89qT3t5NZ6jNJJI5hjdMqBkCMgA7ehyc06ubiK3haWZwqgf7wOtV6YPcyXbyAILg4VTuVHAFwf1PzWnLfFGXFHJmy4mm1G57uJ3iBPgUNw8C/nb+g/84naW6XGp6jcxurp+7gBBBBKAkn6vj4pNeRJGisViaQhUJlIAYD32JG/1pxoC2/dyvCXMpIEvGoXGBsABtjf15865irkdyxxG1FFFXFIUUUUAUUUUBh1DqVZQykYIPIilUmgWLRleGXiAxE5lZjD5cHETw/HsdtqbV5agKyzS2kq29+FSQnCSqMJL7eTfwn4zW7lXjWLyK8tpjKofTkQsy4z32Oe35fLz9ufM+1Os692E1W2sre8++wzQ98be7BkMA4iOAPniYepJrPPxnmvjj9NazOJXMsPbvQJNZn0uSGRYuB3id2GQqsARt1OVwB60ad2T0ixVeK2W5lH+ZcDi+g5D4FV2D7VYLmFodS0dxxbE28+cHzGQMHkfipFr2/s7p0t44rxnc8KiOBWkb2AbGfXHxVv9DPC3UeFs/KjzZd9IiRPvDxRqkZcIvCAAeEb/AKkj4pjVVve10Oj2ayT6HqsNsgwGaNMD3PEce5pC32pSXlwLXQ9BnurljhUd8n34VB2+RVEfFy5vyldB5on1nSMEmo2karBDc6jDFG1xcd6rFo90A4QApfkCCD4ee+cb1VrXSu1epy28/ay6WwspWIGn2bcLOeiyOCdjvsCc/pVqQWtjFHbRrHCmMRwxrjb+FR/auOXhel2yDayrvw3yPNPL3t0VLD8CLnhQfPM+v/SsLHLdyGG28PSScjIj/ufT6+u+1sZ7kq04aCD8o2dv/wAj9fanMMMcMaxxIqIowFUYAqU4nT5WV3lUrjBA03R7exRvFJcSOfHLO3GT6DPIegqfFDHCCIo1Qc8KuK2AYorQkl4Z22/QooorpwKKKKAKKKKAweVKtam4ytkvJxxTfy+Xyf0BpozBULMQAOZJ5VXFm795Lk/5zcS/y8l/Tf5NVZb4yW4Y5UabjglntLJ/GbiUZQdY13b45A++Otcu+2qbj7bd30js4h9Sxrq2nJx6/b3Awf3E8ag/lDR8Tf8AywvxXG/tYmMv2gaqp5QrDGP/AKlb/uNel/BxrOm/8ZX8ut7KZdAFBkb5AzXRvsZtLdrvUpu7SS6WJVQO26oScke5A+gqj6fpGoa5P920q2a5mVTIUUgHhHPGTvzrqf2cdi9U0TW5zqkRjSayRoriFv8AluW3UnHPHMbivQ/mFF4rhPVdFGF8aTJ1lqGoXuuappl/pXc6fEg7q4Y5EwOxBHLz+lXbsvp9rYaNarZ2cFsGiUkQoFzt1868/sBJbrvru4eYYwUChQ3vj/ZpyBgY6V8x8fDWPe+v0a8uRVo8SxJNGY5UV0bYqwyD8UqurSHTrq2vLe3ijhQmOURoARxkANtzwQM+hJ6YpzS7XjjS59tiACfyjiAJ+BvWoqGArNFFAFFFFAFFFFAFFFFAFFFFAJdcnDTQ2bHwt4pB+bOyr7HxH/TvUZSGwVIIPLB51K1fTpp7qO6tmUsuAyE4zjiAweh8Z+nSoNjpl44hyBbtbRCPDgFZDyPLfGwwfX6ZskVVGrFkmZN0JMcGiTR7OS0ZY/4kMbMc+5RTWu+7G6Dql7DqN5p0L3fGskkhXeUgYAf8w5c/IUzm00tp8FvHIBLb8JjkYdQMb+hBI9jXuwme6tknU44wQysc8LAkEbeoNa4qo7l6MldvsUWvZew0ztHLrVmixTTxCHuUULGBnJO3U4H0qwcLuVLAKAc461jumLKXYMF3FbqVTruns4kArNFFRJBS7XQW05h/hMkYceaFwGHyM0xpbqQNxe2lmTiNiZpPMhCpA9PERn0260AyooHKigCiiigCiiigCiiigCiiigMYoAArNFAFLJbe4sZXnsR3kTvxy2vn5lD0J54OxOeROaZ1B1XVbLS7czXs4jXcgYyzY8lG5NAaG1u2jI7+O6hVjwq0luwBby5c9q9Wms2tzcdx+8ilO8azLwmVfNf7cx5YxVBuftKtb7VraFrN7ewjkbjnl3fPCwGVHIb+tTP+LtEfW7KzKx3ttcgxyPjKxEkcJOee/lypUZFSXEkuDney8XOrafaSd1dXtvFJjJV3AIFR37Qabj9xdx3LD/Ltj3jH4HL5qdbW8FrH3dtDHCmc8MahRn4pBJe2txrGoW1rdxTPHwNNGjhjGxGMHHI4UbVC25naR3HKqtMnjUZdSRE01ZolY+O4khKhFHPhDc26csDmfIzLSxSBnleSWedxhpZSCxHlsAAPQCkug69p/wC07jQu+xeROZAhGzBvGQDyJGTtzxVkG9SXhFrT0ZooorpwKKKKAKKKKAKKKKAKKKKAKKKKAKWaIontzeyjiuJmbiY9AGICjyAx/XmaxRQFM+17SrL9lw6ksKrdiYRmRRjjUg7N58q5bYeK8gXOOJwuRzG9FFehgb+hlNr8jsn2n6xe6XpNrFYS9ybu47l5F/Gq8JJ4T0PrXF1d4J5FhkdCrFeJWIJGOpFFFQ+Ik+mdsY9nriW21u0miY8a3MRBO/ORQf0Jr6LXl80UVH5i1aO4/DNFFFZCwKKKKAKKKKAKKKKA/9k='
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
</style>
