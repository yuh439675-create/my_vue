<template>
  <div>
    <!-- 3. 配置 el-menu -->
    <el-menu
      :default-active="$route.path" 
      class="el-menu-demo"
      mode="horizontal"
      @select="handleSelect" 
      :router="true" 
      background-color="#545c64"
      text-color="#fff"
      active-text-color="#ffd04b">
      <!-- 4. 配置菜单项，index 设置为路由路径 -->
      <el-menu-item index="/login">登录</el-menu-item>
      <el-menu-item index="/about">用户列表</el-menu-item>
      <!-- 更多菜单项... -->
    </el-menu>

    <!-- 路由出口，页面内容将在此渲染 -->
    <router-view></router-view>
  </div>
</template>

<script>
import { useRoute } from 'vue-router'

export default {
  setup() {
    const route = useRoute()

    // 可选：处理菜单选择事件
    const handleSelect = (index, indexPath) => {
      console.log('选中菜单:', index, indexPath)
    }

    return {
      handleSelect
    }
  }
}
</script>