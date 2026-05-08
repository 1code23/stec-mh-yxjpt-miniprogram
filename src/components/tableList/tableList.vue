<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-04 13:28:56
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-19 14:57:29
 * @FilePath: \stec-yxjpt-app\src\components\tableList\tableList.vue
 * @Description: 
 * 
-->
<template>
  <view v-for="item in tableData" :key="item">
    <slot :data="item"></slot>
  </view>
  <wd-loadmore :state="loadMoreState" />
</template>

<script setup lang="ts">
import { useTable } from '@/hooks/useTable'

export interface ProTableProps {
  requestApi?: (params: any) => Promise<any> // 请求表格数据的 api ==> 非必传
  requestError?: (params: any) => void // 表格 api 请求错误监听 ==> 非必传
  dataCallback?: (data: any) => any // 返回数据的回调函数，可以对数据进行处理 ==> 非必传
  pagination?: boolean // 是否需要分页组件 ==> 非必传（默认为true）
  initParam?: any // 初始化请求参数 ==> 非必传（默认为{}）
}

// 接受父组件参数，配置默认值
const props = withDefaults(defineProps<ProTableProps>(), {
  pagination: true,
  initParam: {},
})

// 表格操作 Hooks
const { tableData, pageable, searchParam, getTableList, search, loadMoreState } = useTable(
  props.requestApi,
  props.initParam,
  props.pagination,
  props.dataCallback,
  props.requestError,
)

onShow(() => {
  search()
})

onPullDownRefresh(() => {
  search()
  setTimeout(function () {
    // 操作完成时，必须结束下拉刷新，否则一直会有 loading 标志
    uni.stopPullDownRefresh()
  }, 1000)
})

onReachBottom(() => {
  if (pageable.value.pageNum < pageable.value.totalPage) {
    pageable.value.pageNum = pageable.value.pageNum + 1
    getTableList()
  }
})
defineExpose({
  search,
})
</script>

<style lang="scss" scoped></style>
