<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-08 16:02:29
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-15 15:55:26
 * @FilePath: \stec-yxjpt-app\src\pages\plan\workDetail.vue
 * @Description: 
 * 
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '作业详情',
  },
}
</route>
<template>
  <view class="">
    <uni-collapse>
      <uni-collapse-item title="病害列表" :show-animation="true" :open="true">
        <uni-table ref="table" border stripe emptyText="暂无更多数据">
          <uni-tr>
            <uni-th width="50" align="center">序号</uni-th>
            <uni-th width="100" align="center">病害类型</uni-th>
            <uni-th width="100" align="center">路格名称</uni-th>
            <uni-th width="100" align="center">采集时间</uni-th>
          </uni-tr>
          <uni-tr v-for="(item, index) in diseaseList" :key="index">
            <uni-td align="center">{{ index + 1 }}</uni-td>
            <uni-td>{{ item.diseaseType }}</uni-td>
            <uni-td>
              <view class="name">{{ item.structureName }}</view>
            </uni-td>
            <uni-td>{{ dayjs(item.collectTime).format('YYYY-MM-DD HH:mm:ss') }}</uni-td>
          </uni-tr>
        </uni-table>
      </uni-collapse-item>
      <uni-collapse-item title="检查内容" :show-animation="true" :open="true">
        <uni-table ref="table" border stripe emptyText="暂无更多数据">
          <uni-tr>
            <uni-th width="50" align="center">序号</uni-th>
            <uni-th width="100" align="center">资产名称</uni-th>
            <uni-th width="100" align="center">路格名称</uni-th>
            <uni-th width="100" align="center">打卡时间</uni-th>
          </uni-tr>
          <uni-tr v-for="(item, index) in assetList" :key="index">
            <uni-td align="center">{{ index + 1 }}</uni-td>
            <uni-td>{{ item.assetcName }}</uni-td>
            <uni-td>
              <view class="name">{{ item.structureResourceName }}</view>
            </uni-td>
            <uni-td>{{ dayjs(item.clockInDate).format('YYYY-MM-DD HH:mm:ss') }}</uni-td>
          </uni-tr>
        </uni-table>
      </uni-collapse-item>
    </uni-collapse>
    <view style="bottom: 0px; width: 100%" class="position-fixed flex justify-between">
      <wd-button @click="addDisease" size="medium" :round="false">新增病害</wd-button>
      <wd-button @click="endWork" size="medium" :round="false">结束作业</wd-button>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { inspectionPlanApi } from '@/api'
import dayjs from 'dayjs'
// import UniCollapse from '@/components/uni-collapse/uni-collapse.vue'
// import UniCollapseItem from '@/components/uni-collapse-item/uni-collapse-item.vue'
// import UniTable from '@/components/uni-table/uni-table.vue'
// import UniTr from '@/components/uni-tr/uni-tr.vue'
// import UniTh from '@/components/uni-th/uni-th.vue'
// import UniTd from '@/components/uni-td/uni-td.vue'

const collapse = ref(['item1'])
const inspectionPlanId = ref(null)

const diseaseList = ref([])

const assetList = ref([])

const projectId = ref(null)

onBackPress((option) => {
  uni.navigateTo({
    url: '/pages/plan/planDetail',
  })
  return true
})
onLoad((option) => {
  projectId.value = option.projectId
})

onShow(() => {
  if (uni.getStorageSync('planId')) {
    const id = uni.getStorageSync('planId').id
    inspectionPlanId.value = id
    getData(inspectionPlanId.value)
  }
})

const getData = async (id) => {
  const res = await inspectionPlanApi.planExecuteDetail({ id })
  diseaseList.value = res.result.diseaseList
  assetList.value = res.result.assetList
  // diseaseList.value = [{ count: 1 }]
}

const addDisease = () => {
  uni.navigateTo({
    url: `./addDisease?id=${inspectionPlanId.value}&projectId=${projectId.value}`,
  })
}

const endWork = () => {
  uni.navigateTo({
    url: './endWork?id=' + inspectionPlanId.value,
  })
}
</script>

<style lang="scss" scoped>
//
</style>
