<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-04 13:28:56
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-03-12 15:29:27
 * @FilePath: \stec-yxjpt-app\src\pages\plan\index.vue
 * @Description: 
 * 
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '计划列表',
    enablePullDownRefresh: true,
  },
}
</route>
<template>
  <view class="plan-list pb-10 !pt-14 relative">
    <view style="position: fixed; top: 0; left: 0; z-index: 999; width: 100%">
      <wd-tabs v-model="tab" @change="handelTabChange">
        <block>
          <wd-tab title="全部" name="全部"></wd-tab>
        </block>
        <block>
          <wd-tab title="当日" name="当日"></wd-tab>
        </block>
      </wd-tabs>
    </view>

    <table-list ref="refTable" :requestApi="getDataApi">
      <template v-slot="scope">
        <wd-card :title="scope.data.code" type="rectangle">
          <wd-cell title="计划名称" :value="scope.data.name" />
          <wd-cell
            title="专业类型"
            :value="getNameByCode(scope.data.professionType, 'jhbh_zylx')"
          />
          <wd-cell title="巡检类型" :value="getNameByCode(scope.data.inspectionType, 'jhb_xjlx')" />
          <wd-cell title="封闭类型" :value="getNameByCode(scope.data.closeType, 'jhb_fblx')" />
          <wd-cell title="巡检路线" :value="scope.data.name" />
          <wd-cell
            title="计划开始时间"
            :value="dayjs(scope.data.planStartDate).format('YYYY-MM-DD HH:mm:ss')"
          />
          <wd-cell
            title="计划结束时间"
            :value="dayjs(scope.data.planEndDate).format('YYYY-MM-DD HH:mm:ss')"
          />
          <wd-cell title="状态" :value="getNameByCode(scope.data.status, 'jhb_jhzt')" />
          <template #footer>
            <wd-button @click="goDetail(scope.data.id)" size="small" plain>查看详情</wd-button>
          </template>
        </wd-card>
      </template>
    </table-list>
  </view>
</template>

<script lang="ts" setup>
import { inspectionPlanApi } from '@/api'
import { getNameByCode } from '@/utils'
import dayjs from 'dayjs'
import tableList from '@/components/tableList/tableList.vue'
function goDetail(id: number) {
  uni.setStorage({
    key: 'planId',
    data: {
      id,
    },
    success: function () {},
  })
  uni.navigateTo({
    url: './planDetail',
  })
}

const tab = ref('全部')
const refTable = ref(null)
const getDataApi = (params) => {
  const apiParams = params
  apiParams.params = {}
  if (tab.value === '当日') {
    apiParams.params = {
      planStartDate: dayjs().format('YYYY-MM-DD 00:00:00'),
      planEndDate: dayjs().format('YYYY-MM-DD 23:59:59'),
    }
  }
  return inspectionPlanApi.list(params)
}
const handelTabChange = ({ index, name }) => {
  console.log(index, name)
  nextTick(() => {
    refTable.value.search()
  })
}
onReachBottom(() => {})
</script>

<style lang="scss" scoped>
.plan-list {
  padding: 20rpx;
  background: #eeeeee;
}
</style>
