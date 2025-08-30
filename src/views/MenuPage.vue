<!-- src/views/MenuPage.vue（菜单页） -->
<template>
  <div class="menu-page">
    <h2>菜单页</h2>
    <!-- 这里放你的菜单内容，比如导航栏、功能按钮等 -->
    <el-menu :default-active="activeIndex" class="el-menu-demo">
      <el-menu-item index="1">首页</el-menu-item>
      <el-menu-item index="2">数据管理</el-menu-item>
      <el-menu-item index="3">设置</el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
const activeIndex = ref('1')
</script>