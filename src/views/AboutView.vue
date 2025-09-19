<template>
  <div>
    <!-- 搜索框 -->
  <SearchBox :options="mList" @search="handleSearch" :clear="clear"></SearchBox>
  <!-- 表格 -->
  <DataTable :tableData="tableData" @deleteD="handleDelete" @piliang="piliang" @tiaojian="tiaojian"></DataTable>
  <!-- 分页 -->
  <pagination :total="total" @handleSizeChange="handleSizeChange" @handleCurrentChange="handleCurrentChange">
  </pagination>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import SearchBox from '../components/SearchBox.vue';
import DataTable from '../components/DataTable.vue';
import pagination from '../components/pagination.vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
var router = useRouter()
//搜索框里项目list
let mList = ref([])
let clear = ref(false)
let tableData = ref([])
let total = ref(0)

//分页的变量
let currentPage = ref(1)
let pageSize = ref(10)

const message = ref('Hello, Vue 3!');
// 页面加载完成后获取数据
onMounted(() => {
  fetchMn()
  fetchData()
});


//----------------------------------------------------------------------条件搜索
function tiaojian(data) {
  axios.get('http://117.72.87.70:8081/api/chaxun_user_yy/', {
    params: {
      name: data.name,
      sex: data.sex,
      _page: currentPage.value,
      _per_page: pageSize.value
    }
  })
    .then(res => {
        tableData.value = res.data.data
        total.value = res.data.items
    })
    .catch(err => {
      console.error(err);
    })
}
//--------------------------------------------------------------获取首页数据
function fetchData() {
  axios.get('http://117.72.87.70:8081/api/select_user_yy/', {
    params: {
      _page: currentPage.value,
      _per_page: pageSize.value
    }
    ,
    headers: {
      "TOKEN": localStorage.getItem("Token")
    }
  })
    .then(res => {
      if (res.data) {
        tableData.value = res.data.data
        total.value = res.data.items
      } else {
      }

    })
    .catch(err => {
      console.error(err);
    })
}

// ---------------------------------------------------------切换每页的条数时
function handleSizeChange(size) {
  pageSize.value = size
  clear.value = true
  axios.get('http://117.72.87.70:8081/api/select_user_yy/', {
    params: {
      _page: currentPage.value,
      _per_page: pageSize.value
    }
    // ,
    // headers: {
    //   "TOKEN": localStorage.getItem("Token")
    // }
  })
    .then(res => {
      tableData.value = res.data.data
    })
    .catch(err => {
      console.error(err);
    })
}
// --------------------------------------------------------------切换页码时
function handleCurrentChange(page) {
  clear.value = true
  currentPage.value = page
  axios.get('http://117.72.87.70:8081/api/select_user_yy/', {
    params: {
      _page: currentPage.value,
      _per_page: pageSize.value
    }
    // ,
    // headers: {
    //   "TOKEN": localStorage.getItem("Token")
    // }
  })
    .then(res => {
      tableData.value = res.data.data
    })
    .catch(err => {
      console.error(err);
    })
}


// 获取下拉菜单数据
function fetchMn() {
  axios.get("http://localhost:3000/Mn")
    .then(res => {
      mList.value = res.data
    })
    .catch(err => {
      console.error(err);
    })
}

// --------------------------------------------------------------------------批量删除
function piliang(data) {
    if (confirm('是否批量删除')){
    data.forEach(element => {
    axios.delete('http://117.72.87.70:8081/api/delete_user_yy/' + element.id,
    //  {
    //   headers: {
    //     "TOKEN": localStorage.getItem("Token")
    //   }
    // }
    )
      .then(res => {
        // if (res.data.flag) {
        //   fetchData();
        // } else {
        //   alert(res.data.data)
        //   router.push('/login')
        // }
        fetchData()
      })
      .catch(err => {
        console.error(err);
      })
  });
    }
}

//------------------------------------------------------------------------------删除数据
function handleDelete(data) {
  if (confirm('是否删除')){
    axios.delete('http://117.72.87.70:8081/api/delete_user_yy/' + data, 
  // {
  //   headers: {
  //     "TOKEN": localStorage.getItem("Token")
  //   }
  // }
  )
    .then(res => {
      // if (res.data.flag) {
        fetchData();
      // } else {
      //   alert(res.data.msg)
      //   router.push('/login')
      // }

    })
    .catch(err => {
      console.error(err);
    })

}
  }
  

</script>

<style>

#d1{
  margin-top: 15px;
  text-align: center;
}

</style>