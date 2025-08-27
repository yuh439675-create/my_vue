<template>
  <div class="container">
    <!-- <el-button type="primary" @click="piliang">批量删除</el-button> -->
    <!-- 条件搜索 -->
    <el-form label-width="100px" :model="form">
      <el-form-item label="类别: ">
        <el-select v-model="age" placeholder="选择账号" style="width: 310px">
          <el-option v-for="item in leibies" :key="item.value" :label="item.label" :value="item.label" />
        </el-select>
      </el-form-item>

      <el-form-item label="类别:">
        <el-select v-model="sizeForm.region" placeholder="请选择账号" style="width: 310px">
          <el-option label="Zone one" value="shanghai" />
          <el-option label="Zone two" value="beijing" />
        </el-select>
      </el-form-item>
      <el-form-item label="学生姓名" prop="product_name" id="xs">
        <el-input v-model="product_name" style="width: 310px;" id="cx"></el-input>
      </el-form-item>

      <el-form-item>
        <el-button type="success" plain @click="search" id="ss">搜 索</el-button>
        <el-button type="warning" plain @click="resetForm()">重 置</el-button>
        <el-button type="danger" plain @click="piliang">批量删除</el-button>
        <el-button type="primary" plain @click="shua">刷新</el-button>
        <el-button type="primary" plain @click="tianjia">添加</el-button>
      </el-form-item>

      <el-progress :text-inside="true" :stroke-width="24" :percentage="100" status="success"/>             <!-- 进度条 -->

    </el-form>
    <el-table :data="props.tableData" stripe @row-dblclick="shuangji2" @selection-change="handleSelectionChange" style="border: opx;">
      <el-table-column type="selection" width="55" />
      <el-table-column type="index" label="序号" width="80" align="center" show-overflow-tooltip />
      <el-table-column prop="product_name" label="产品名称" width="180" align="center" show-overflow-tooltip />
      <el-table-column prop="quantity" label="数量" width="180" align="center" show-overflow-tooltip />
      <el-table-column prop="price" label="单价" width="180" align="center" show-overflow-tooltip />
      <el-table-column prop="customer_id" label="客户姓名" width="180" align="center" show-overflow-tooltip />
      <el-table-column prop="order_date" label="订单日期" width="180" align="center" show-overflow-tooltip />
      <el-table-column prop="status" label="订单状态" width="180" align="center" show-overflow-tooltip />
      <!-- <el-table-column prop="status" label="状态" width="180" align="center" show-overflow-tooltip>
        <template #default="scope">
          使用 moment.js 格式化时间
          <span v-if="scope.row.status == 1">已上架</span>
          <span v-if="scope.row.status == 0">未上架</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column prop="create_time" label="创建时间" width="180" align="center" show-overflow-tooltip>
        <template #default="scope"> -->
          <!-- 使用 moment.js 格式化时间 -->
          <!-- {{ moment(scope.row.create_time).format('YYYY-MM-DD HH:mm:ss') }}
        </template>
      </el-table-column>
      <el-table-column prop="update_time" label="修改时间" width="180" align="center" show-overflow-tooltip>
        <template #default="scope"> -->
          <!-- 使用 moment.js 格式化时间 -->
          <!-- {{ moment(scope.row.update_time).format('YYYY-MM-DD HH:mm:ss') }}
        </template>
      </el-table-column> -->

      <!-- <el-table-column prop="project" label="所属项目" width="180"  align="center" show-overflow-tooltip/> -->
      <el-table-column label="操作" align="center" show-overflow-tooltip>
        
        <template #default="scope">
          <el-icon @click="edit(scope.row.id)" style=" padding: 2px; color: blue;" id="xg">
            <EditPen />
          </el-icon>
          <el-icon style="padding: 2px; color:red;" @click="deleteD(scope.row.id)">
            <Delete />
          </el-icon>
          <el-button type="primary" plain @click="shua1">修改</el-button>
          <el-button type="primary" plain @click="shua2">删除</el-button>
          <el-button type="primary" plain @click="shua2">查看详情</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
    <!-- 弹窗 -->
    <el-dialog v-model="dialogVisible" title="菜品展示" width="500" :before-close="handleClose" align="center">
      <p>ID:        {{ listdata.id }}</p>
      <p>测试模块:   {{ listdata.product_name }}</p>
      <p>用例标题:   {{ listdata.quantity }}</p>
      <p>前提条件:   {{ listdata.price }}</p>
      <p>前提条件:   {{ listdata.customer_id }}</p>
      <p>前提条件:   {{ listdata.order_date }}</p>
      <p>前提条件:   {{ listdata.status }}</p>
      <!-- <p>创建时间:   {{ moment(listdata.create_time).format('YYYY-MM-DD HH:mm:ss') }}</p>
      <p>修改时间:   {{ moment(listdata.update_time).format('YYYY-MM-DD HH:mm:ss') }}</p> -->
      <template #footer>
      </template>
    </el-dialog>

</template>

<script setup>
import { defineProps, ref, onMounted } from 'vue';
import { Delete, EditPen } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router';
import axios from 'axios';
import moment from 'moment';
const router = useRouter();

var product_name = ref('')
var age = ref('')
var form = ref({
  product_name: product_name,
})

// -----------------------------------------------------------------------------------------------
const sizeForm = ref({
  region: ''
});


// 错误处理示例
try {
  // 这里可以进行一些逻辑处理
} catch (error) {
  console.error('出现错误:', error);
}

//--------------------------------------------------------------- 双击 回显 数据弹窗
const listdata=ref([])
const dialogVisible=ref(false)
function shuangji2(data) {
  console.log('双击看看数据data:', data)
  // router.push('/showuser/'+data.id)
  listdata.value=data
  dialogVisible.value=true
}

function search() {
  emit('tiaojian', form.value)
}

// 接受父组件传过来的值
// 声明 props
const props = defineProps({
  tableData: {
    type: Array
  }
});

const delDate = ref([])
// defineEmits 定义了emit
import { defineEmits } from 'vue';
const emit = defineEmits();
// ------------------------------------------------------------------------删除数据
function deleteD(id) {
    emit('deleteD', id)
}
// ----------------------------------------------------------处理表格中选中行的数据变化
function handleSelectionChange(data) {
  delDate.value = data
}
function piliang() {
  emit('piliang', delDate.value)
}
//-----------------------------------------------------------------编辑数据
function edit(id) {
  router.push('/edititem/' + id);
}

//------------------------------------------------------------------ 回显数据 跳转
// function shuangji2(data) {
//   router.push('/huixian/' + data.id);
// }

onMounted(() => {
  fetchMn()
});

// -----------------------------------------------------------动态获取下拉列表
const leibies = ref([])
function fetchMn() {
  axios.get("http://127.0.0.1:8000/select_data/")
    .then(res => {
      leibies.value = res.data.data
    })
    .catch(err => {
      console.error(err);
    })
}

// ----------------------------------------------重置表单
function resetForm() {
  name.value = '';
  age.value = '';
  sizeForm.value.region = '';
}

// ----------------------------------------------刷新页面
function shua() {
  window.location.reload();
}

function tianjia(){
  router.push('/additem')
}

</script>

<style>
el-table-column {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>