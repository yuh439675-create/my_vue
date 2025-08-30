<template>
  <div class="common-layout">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside width="250px" class="aside">
        <el-menu default-active="1" class="demo" @open="handleOpen" @close="handleClose" background-color="#304156"
          text-color="#fff" active-text-color="#3090ff">

          <el-sub-menu index="1">
            <!-- 第一个模块的名字 -->
            <template #title>
              <el-icon><icon-menu /></el-icon>
              <span style="margin-left: -10px;">月考</span>
            </template>

            <!-- 第一个下拉框 -->
            <el-menu-item index="1" style="background: #1f2d3d;">
              <router-link to="/login" style="color: #bfcbd9;text-decoration: none;">仪表盘</router-link>
            </el-menu-item>

            <!-- 第一二个下拉框 -->
            <el-menu-item index="2" style="background: #1f2d3d;" id="lb">
              <router-link to="/about" style="color: #bfcbd9;text-decoration: none;" id="lb">用户列表</router-link>
            </el-menu-item>
            <!-- 登录 -->
            <el-menu-item index="3" style="background: #1f2d3d;">
              <router-link to="/home" style="color: #bfcbd9;text-decoration: none;">BUG管理</router-link>
            </el-menu-item>

          </el-sub-menu>
        </el-menu>
      </el-aside>
      <!-- 中心 -->
      <el-container>
        <el-main class="main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script>
export default {
  methods: {
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    }
  }
}; 
</script>
<style>
.demo:not(.el-menu--collapse) {
  width: 250px;
  min-height: 200vh;
}
</style>