<template>
  <div class="flex h-screen overflow-hidden">
    <!-- 侧边导航栏 -->
    <aside class="w-64 bg-white shadow-md flex-shrink-0 hidden md:block transition-all duration-300 ease-in-out z-20">
      <div class="p-5 border-b border-gray-100">
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <i class="fa fa-bug text-white text-lg"></i>
          </div>
          <h1 class="text-xl font-bold text-primary">BugTrack</h1>
        </div>
      </div>
      
      <nav class="p-4">
        <p class="text-xs uppercase text-gray-500 font-semibold mb-3 pl-2">主菜单</p>
        <ul class="space-y-1">
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-medium">
              <i class="fa fa-tachometer w-5 text-center"></i>
              <span>仪表盘</span>
            </a>
          </li>
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <i class="fa fa-list w-5 text-center"></i>
              <span>Bug列表</span>
            </a>
          </li>
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <i class="fa fa-plus-circle w-5 text-center"></i>
              <span>提交Bug</span>
            </a>
          </li>
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <i class="fa fa-calendar w-5 text-center"></i>
              <span>里程碑</span>
            </a>
          </li>
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <i class="fa fa-bar-chart w-5 text-center"></i>
              <span>统计分析</span>
            </a>
          </li>
        </ul>
        
        <p class="text-xs uppercase text-gray-500 font-semibold mt-8 mb-3 pl-2">项目</p>
        <ul class="space-y-1">
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <span class="w-2 h-2 rounded-full bg-primary"></span>
              <span>电商平台</span>
            </a>
          </li>
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <span class="w-2 h-2 rounded-full bg-secondary"></span>
              <span>管理系统</span>
            </a>
          </li>
          <li>
            <a href="#" class="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-bg">
              <span class="w-2 h-2 rounded-full bg-success"></span>
              <span>移动应用</span>
            </a>
          </li>
        </ul>
      </nav>
      
      <div class="absolute bottom-0 w-full p-4 border-t border-gray-100">
        <div class="flex items-center space-x-3">
          <img :src="userAvatar" alt="用户头像" class="w-10 h-10 rounded-full object-cover">
          <div>
            <p class="font-medium text-sm">{{ userName }}</p>
            <p class="text-xs text-gray-500">{{ userRole }}</p>
          </div>
          <button class="ml-auto text-gray-400 hover:text-gray-600" @click="handleLogout">
            <i class="fa fa-sign-out"></i>
          </button>
        </div>
      </div>
    </aside>

    <!-- 主内容区域 -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- 顶部导航 -->
      <header class="bg-white shadow-sm z-10">
        <div class="flex items-center justify-between p-4">
          <div class="flex items-center">
            <button class="md:hidden mr-4 text-gray-500 hover:text-gray-700" @click="toggleSidebar">
              <i class="fa fa-bars text-xl"></i>
            </button>
            <div class="relative">
              <input 
                type="text" 
                placeholder="搜索Bug、项目或用户..." 
                class="pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary w-64 transition-all"
                v-model="searchQuery"
              >
              <i class="fa fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            </div>
          </div>
          
          <div class="flex items-center space-x-5">
            <button class="relative text-gray-500 hover:text-primary transition-colors">
              <i class="fa fa-bell text-xl"></i>
              <span class="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-white text-xs flex items-center justify-center">{{ notificationCount }}</span>
            </button>
            <button class="relative text-gray-500 hover:text-primary transition-colors">
              <i class="fa fa-envelope text-xl"></i>
              <span class="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-white text-xs flex items-center justify-center">{{ messageCount }}</span>
            </button>
            <div class="hidden md:flex items-center space-x-2">
              <img :src="userAvatar" alt="用户头像" class="w-8 h-8 rounded-full object-cover">
              <span class="text-sm font-medium">{{ userName }}</span>
            </div>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <main class="flex-1 overflow-y-auto p-6 bg-gray-50 scrollbar-hide">
        <div class="max-w-7xl mx-auto">
          <!-- 页面标题 -->
          <div class="mb-8">
            <h2 class="text-[clamp(1.5rem,3vw,2rem)] font-bold text-gray-800">Bug提交</h2>
            <p class="text-gray-500 mt-1">报告问题并跟踪解决进度</p>
          </div>
          
          <!-- 统计卡片 -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="bg-white rounded-xl shadow-card p-6 hover:shadow-hover transition-all-300">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-gray-500 text-sm">总Bug数</p>
                  <h3 class="text-3xl font-bold mt-1">{{ stats.total }}</h3>
                  <p class="text-success text-sm mt-2 flex items-center">
                    <i class="fa fa-arrow-up mr-1"></i> {{ stats.totalChange }} 较上周
                  </p>
                </div>
                <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <i class="fa fa-bug text-xl"></i>
                </div>
              </div>
            </div>
            
            <div class="bg-white rounded-xl shadow-card p-6 hover:shadow-hover transition-all-300">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-gray-500 text-sm">待解决</p>
                  <h3 class="text-3xl font-bold mt-1">{{ stats.pending }}</h3>
                  <p class="text-danger text-sm mt-2 flex items-center">
                    <i class="fa fa-arrow-up mr-1"></i> {{ stats.pendingChange }} 较上周
                  </p>
                </div>
                <div class="w-12 h-12 rounded-full bg-danger/10 flex items-center justify-center text-danger">
                  <i class="fa fa-exclamation-triangle text-xl"></i>
                </div>
              </div>
            </div>
            
            <div class="bg-white rounded-xl shadow-card p-6 hover:shadow-hover transition-all-300">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-gray-500 text-sm">处理中</p>
                  <h3 class="text-3xl font-bold mt-1">{{ stats.inProgress }}</h3>
                  <p class="text-warning text-sm mt-2 flex items-center">
                    <i class="fa fa-minus mr-1"></i> {{ stats.inProgressChange }} 较上周
                  </p>
                </div>
                <div class="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center text-warning">
                  <i class="fa fa-spinner text-xl"></i>
                </div>
              </div>
            </div>
            
            <div class="bg-white rounded-xl shadow-card p-6 hover:shadow-hover transition-all-300">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-gray-500 text-sm">已解决</p>
                  <h3 class="text-3xl font-bold mt-1">{{ stats.resolved }}</h3>
                  <p class="text-success text-sm mt-2 flex items-center">
                    <i class="fa fa-arrow-up mr-1"></i> {{ stats.resolvedChange }} 较上周
                  </p>
                </div>
                <div class="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center text-success">
                  <i class="fa fa-check-circle text-xl"></i>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 主要内容区：表单和图表 -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Bug提交表单 -->
            <div class="lg:col-span-2 bg-white rounded-xl shadow-card p-6 md:p-8">
              <h3 class="text-xl font-bold mb-6">提交新Bug</h3>
              
              <form @submit.prevent="handleSubmit">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Bug标题 <span class="text-danger">*</span></label>
                    <input 
                      type="text" 
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                      placeholder="简洁描述问题"
                      v-model="bugForm.title"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">所属项目 <span class="text-danger">*</span></label>
                    <select 
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all appearance-none bg-white"
                      v-model="bugForm.project"
                    >
                      <option value="">选择项目</option>
                      <option value="1">电商平台</option>
                      <option value="2">管理系统</option>
                      <option value="3">移动应用</option>
                      <option value="4">其他项目</option>
                    </select>
                  </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">严重程度 <span class="text-danger">*</span></label>
                    <div class="flex flex-wrap gap-3">
                      <label class="inline-flex items-center">
                        <input type="radio" name="severity" class="text-primary focus:ring-primary" value="critical" v-model="bugForm.severity">
                        <span class="ml-2 text-sm text-danger">致命</span>
                      </label>
                      <label class="inline-flex items-center">
                        <input type="radio" name="severity" class="text-primary focus:ring-primary" value="high" v-model="bugForm.severity">
                        <span class="ml-2 text-sm text-warning">高</span>
                      </label>
                      <label class="inline-flex items-center">
                        <input type="radio" name="severity" class="text-primary focus:ring-primary" value="medium" v-model="bugForm.severity">
                        <span class="ml-2 text-sm text-blue-500">中</span>
                      </label>
                      <label class="inline-flex items-center">
                        <input type="radio" name="severity" class="text-primary focus:ring-primary" value="low" v-model="bugForm.severity">
                        <span class="ml-2 text-sm text-success">低</span>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">优先级 <span class="text-danger">*</span></label>
                    <select 
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all appearance-none bg-white"
                      v-model="bugForm.priority"
                    >
                      <option value="high">高 - 立即处理</option>
                      <option value="medium">中 - 计划处理</option>
                      <option value="low">低 - 后续处理</option>
                    </select>
                  </div>
                </div>
                
                <div class="mb-6">
                  <label class="block text-sm font-medium text-gray-700 mb-1">Bug描述 <span class="text-danger">*</span></label>
                  <textarea 
                    rows="4" 
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all resize-none"
                    placeholder="详细描述问题出现的步骤、现象和预期结果"
                    v-model="bugForm.description"
                    required
                  ></textarea>
                </div>
                
                <div class="mb-6">
                  <label class="block text-sm font-medium text-gray-700 mb-1">复现步骤</label>
                  <textarea 
                    rows="3" 
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all resize-none"
                    placeholder="1. 第一步操作&#10;2. 第二步操作&#10;3. 问题出现"
                    v-model="bugForm.reproduceSteps"
                  ></textarea>
                </div>
                
                <div class="mb-6">
                  <label class="block text-sm font-medium text-gray-700 mb-1">截图/附件</label>
                  <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer bg-gray-50" @click="triggerFileUpload">
                    <input 
                      type="file" 
                      class="hidden" 
                      id="file-upload" 
                      multiple 
                      accept="image/*,.zip,.rar,.pdf"
                      @change="handleFileUpload"
                    >
                    <div class="text-gray-400 mb-2">
                      <i class="fa fa-cloud-upload text-3xl"></i>
                    </div>
                    <p class="text-sm text-gray-600">点击或拖拽文件到此处上传</p>
                    <p class="text-xs text-gray-400 mt-1">支持图片、压缩包、PDF格式，最大50MB</p>
                  </div>
                  
                  <!-- 已上传文件列表 -->
                  <div v-if="uploadedFiles.length > 0" class="mt-3 flex flex-wrap gap-2">
                    <div v-for="(file, index) in uploadedFiles" :key="index" class="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm">
                      <i class="fa fa-file-o mr-2 text-gray-500"></i>
                      <span class="truncate max-w-[150px]">{{ file.name }}</span>
                      <button type="button" class="ml-2 text-gray-500 hover:text-danger" @click="removeFile(index)">
                        <i class="fa fa-times"></i>
                      </button>
                    </div>
                  </div>
                </div>
                
                <div class="flex justify-end space-x-3">
                  <button type="button" class="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors" @click="saveDraft">
                    保存草稿
                  </button>
                  <button 
                    type="submit" 
                    class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-sm hover:shadow flex items-center"
                    :disabled="isSubmitting"
                  >
                    <i v-if="isSubmitting" class="fa fa-spinner fa-spin mr-2"></i>
                    <i v-else class="fa fa-paper-plane mr-2"></i>
                    <span>{{ isSubmitting ? '提交中...' : '提交Bug' }}</span>
                  </button>
                </div>
              </form>
            </div>
            
            <!-- 右侧信息栏 -->
            <div class="space-y-6">
              <!-- 最近提交的Bug -->
              <div class="bg-white rounded-xl shadow-card p-6">
                <h3 class="text-lg font-bold mb-4">最近提交的Bug</h3>
                <div class="space-y-4 max-h-64 overflow-y-auto scrollbar-hide pr-2">
                  <div 
                    v-for="bug in recentBugs" 
                    :key="bug.id"
                    class="p-3 border border-gray-100 rounded-lg hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer"
                  >
                    <div class="flex justify-between items-start">
                      <h4 class="font-medium text-sm">{{ bug.title }}</h4>
                      <span 
                        class="px-2 py-0.5 text-xs rounded-full"
                        :class="getSeverityClass(bug.severity)"
                      >
                        {{ getSeverityText(bug.severity) }}
                      </span>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">{{ bug.project }} · {{ bug.timeAgo }}</p>
                  </div>
                </div>
                <a href="#" class="text-primary text-sm mt-4 inline-block hover:underline">查看全部</a>
              </div>
              
              <!-- 图表统计 -->
              <div class="bg-white rounded-xl shadow-card p-6">
                <h3 class="text-lg font-bold mb-4">Bug状态分布</h3>
                <div class="h-64">
                  <canvas id="bugStatusChart"></canvas>
                </div>
              </div>
              
              <!-- 分配给我的Bug -->
              <div class="bg-white rounded-xl shadow-card p-6">
                <h3 class="text-lg font-bold mb-4">分配给我的Bug</h3>
                <div class="space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-sm">待解决</span>
                    <span class="px-2 py-1 bg-danger/10 text-danger text-xs rounded-full">{{ myBugs.pending }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm">处理中</span>
                    <span class="px-2 py-1 bg-warning/10 text-warning text-xs rounded-full">{{ myBugs.inProgress }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm">待验证</span>
                    <span class="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">{{ myBugs.pendingReview }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 最近活动记录 -->
          <div class="mt-8 bg-white rounded-xl shadow-card p-6 md:p-8">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold">最近活动</h3>
              <a href="#" class="text-primary text-sm hover:underline">查看全部</a>
            </div>
            
            <div class="space-y-6">
              <div v-for="activity in recentActivities" :key="activity.id" class="flex">
                <div class="mr-4 mt-1">
                  <div 
                    class="w-8 h-8 rounded-full flex items-center justify-center"
                    :class="getActivityClass(activity.type)"
                  >
                    <i :class="getActivityIcon(activity.type)"></i>
                  </div>
                </div>
                <div>
                  <p class="text-sm">
                    <span class="font-medium">{{ activity.user }}</span> 
                    {{ activity.action }} 
                    <span class="text-primary font-medium">{{ activity.bugTitle }}</span>
                  </p>
                  <p class="text-xs text-gray-500 mt-1">{{ activity.timeAgo }} · {{ activity.project }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { Chart, registerables } from 'chart.js';

// 状态管理
const searchQuery = ref('');
const sidebarVisible = ref(true);
const notificationCount = ref(3);
const messageCount = ref(5);
const isSubmitting = ref(false);
const uploadedFiles = ref([]);
const chartInstance = ref(null);

// 用户信息
const userName = ref('张开发');
const userRole = ref('管理员');
const userAvatar = ref('https://picsum.photos/id/1005/40/40');

// 统计数据
const stats = reactive({
  total: 142,
  totalChange: '12%',
  pending: 48,
  pendingChange: '8%',
  inProgress: 36,
  inProgressChange: '0%',
  resolved: 58,
  resolvedChange: '15%'
});

// 我的Bug统计
const myBugs = reactive({
  pending: 12,
  inProgress: 8,
  pendingReview: 5
});

// Bug表单数据
const bugForm = reactive({
  title: '',
  project: '',
  severity: 'high',
  priority: 'medium',
  description: '',
  reproduceSteps: ''
});

// 最近提交的Bug列表
const recentBugs = ref([
  { id: 1, title: '首页轮播图点击无响应', severity: 'critical', project: '电商平台', timeAgo: '2小时前' },
  { id: 2, title: '用户信息编辑后保存失败', severity: 'high', project: '管理系统', timeAgo: '昨天' },
  { id: 3, title: '移动端适配问题 - 菜单显示不全', severity: 'medium', project: '移动应用', timeAgo: '2天前' },
  { id: 4, title: '按钮文字显示错误', severity: 'low', project: '电商平台', timeAgo: '3天前' }
]);

// 最近活动记录
const recentActivities = ref([
  { 
    id: 1, 
    user: '李测试', 
    action: '提交了新Bug', 
    bugTitle: '首页轮播图点击无响应', 
    timeAgo: '2小时前', 
    project: '电商平台',
    type: 'submit'
  },
  { 
    id: 2, 
    user: '王开发', 
    action: '标记Bug', 
    bugTitle: '购物车结算错误', 
    timeAgo: '昨天', 
    project: '电商平台',
    type: 'resolve'
  },
  { 
    id: 3, 
    user: '张经理', 
    action: '将Bug分配给赵开发', 
    bugTitle: '用户信息编辑后保存失败', 
    timeAgo: '2天前', 
    project: '管理系统',
    type: 'assign'
  },
  { 
    id: 4, 
    user: '陈测试', 
    action: '对Bug添加了评论', 
    bugTitle: '移动端适配问题', 
    timeAgo: '3天前', 
    project: '移动应用',
    type: 'comment'
  }
]);

// 方法
const toggleSidebar = () => {
  sidebarVisible.value = !sidebarVisible.value;
};

const triggerFileUpload = () => {
  document.getElementById('file-upload').click();
};

const handleFileUpload = (e) => {
  const files = Array.from(e.target.files);
  if (files.length) {
    uploadedFiles.value = [...uploadedFiles.value, ...files];
    // 清空input值，允许重复选择同一文件
    e.target.value = '';
  }
};

const removeFile = (index) => {
  uploadedFiles.value.splice(index, 1);
};

const saveDraft = () => {
  // 保存草稿逻辑
  alert('草稿已保存');
};

const handleSubmit = async () => {
  // 表单验证
  if (!bugForm.title || !bugForm.project || !bugForm.description) {
    alert('请填写必填字段');
    return;
  }
  
  // 模拟提交
  isSubmitting.value = true;
  
  try {
    // 模拟API请求延迟
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 提交成功处理
    alert('Bug提交成功！');
    
    // 重置表单
    Object.keys(bugForm).forEach(key => {
      bugForm[key] = key === 'severity' ? 'high' : (key === 'priority' ? 'medium' : '');
    });
    uploadedFiles.value = [];
  } catch (error) {
    console.error('提交失败:', error);
    alert('提交失败，请重试');
  } finally {
    isSubmitting.value = false;
  }
};

const handleLogout = () => {
  // 登出逻辑
  const confirmLogout = confirm('确定要退出登录吗？');
  if (confirmLogout) {
    // 实际项目中这里会调用登出API并跳转登录页
    alert('已退出登录');
  }
};

// 辅助函数：获取严重程度对应的样式
const getSeverityClass = (severity) => {
  const classes = {
    critical: 'bg-danger/10 text-danger',
    high: 'bg-warning/10 text-warning',
    medium: 'bg-blue-100 text-blue-600',
    low: 'bg-success/10 text-success'
  };
  return classes[severity] || 'bg-gray-100 text-gray-600';
};

// 辅助函数：获取严重程度文本
const getSeverityText = (severity) => {
  const texts = {
    critical: '致命',
    high: '高',
    medium: '中',
    low: '低'
  };
  return texts[severity] || '未知';
};

// 辅助函数：获取活动对应的样式
const getActivityClass = (type) => {
  const classes = {
    submit: 'bg-primary/10 text-primary',
    resolve: 'bg-success/10 text-success',
    assign: 'bg-warning/10 text-warning',
    comment: 'bg-blue-100 text-blue-600'
  };
  return classes[type] || 'bg-gray-100 text-gray-600';
};

// 辅助函数：获取活动对应的图标
const getActivityIcon = (type) => {
  const icons = {
    submit: 'fa fa-plus',
    resolve: 'fa fa-check',
    assign: 'fa fa-exchange',
    comment: 'fa fa-comment'
  };
  return icons[type] || 'fa fa-question';
};

// 初始化图表
onMounted(() => {
  // 导入并注册 Chart.js 组件
  import('chart.js').then(({ Chart, registerables }) => {
    Chart.register(...registerables);
    
    const ctx = document.getElementById('bugStatusChart').getContext('2d');
    
    chartInstance.value = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['待解决', '处理中', '待验证', '已解决'],
        datasets: [{
          data: [48, 36, 22, 58],
          backgroundColor: [
            '#F53F3F', 
            '#FF7D00', 
            '#165DFF', 
            '#00B42A' 
          ],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        // 保持原有的配置项
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              boxWidth: 12,
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.raw || 0;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = Math.round((value / total) * 100);
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
  });
});
</script>

<style scoped>
@layer utilities {
  .content-auto {
    content-visibility: auto;
  }
  .scrollbar-hide {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .text-shadow {
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }
  .transition-bg {
    transition: background-color 0.2s ease-in-out;
  }
  .transition-all-300 {
    transition: all 0.3s ease;
  }
}

/* 基础样式 */
.font-inter {
  font-family: 'Inter', system-ui, sans-serif;
}

/* 颜色变量 */
:root {
  --primary: #165DFF;
  --secondary: #FF7D00;
  --success: #00B42A;
  --warning: #FF7D00;
  --danger: #F53F3F;
  --dark: #1D2129;
  --gray-light: #F2F3F5;
  --gray-medium: #C9CDD4;
}

/* 阴影样式 */
.shadow-card {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.shadow-hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
</style>
