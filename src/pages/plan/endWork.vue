<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-10 13:39:16
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-14 15:05:06
 * @FilePath: \stec-yxjpt-app\src\pages\plan\endWork.vue
 * @Description: 
 * 
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '结束作业',
  },
}
</route>
<template>
  <view class="">
    <wd-form ref="form" :model="inspectionPlanExecute">
      <wd-cell-group custom-class="group" title="巡视结果" border>
        <wd-cell title="是否正常结束" title-width="100px" custom-value-class="cell-left">
          <wd-radio-group shape="dot" v-model="inspectionPlanExecute.normalEnd" inline cell>
            <wd-radio :value="true">是</wd-radio>
            <wd-radio :value="false">否</wd-radio>
          </wd-radio-group>
        </wd-cell>
        <wd-textarea
          v-if="!inspectionPlanExecute.normalEnd"
          label="未正常结束原因"
          label-width="100px"
          v-model="inspectionPlanExecute.abnormalCause"
          placeholder=""
        />
      </wd-cell-group>
      <!-- <wd-cell-group custom-class="group" title="以下内容未打卡" border></wd-cell-group> -->
      <view class="footer">
        <wd-button type="primary" size="large" @click="handleSubmit" block>提交</wd-button>
      </view>
    </wd-form>
  </view>
</template>

<script lang="ts" setup>
import { inspectionPlanApi } from '@/api'

const inspectionPlanId = ref(null)
const inspectionPlanExecute = ref({
  normalEnd: true, // 是否正常结束
  abnormalCause: '', // 异常原因
})

const handleSubmit = () => {
  const submitForm = {
    inspectionPlanId: inspectionPlanId.value,
    pass: true,
    inspectionPlanExecute: inspectionPlanExecute.value,
  }
  inspectionPlanApi.inspectionPlanEndExecute(submitForm).then((res) => {
    if (res.success) {
      uni.navigateBack()
    }
  })
}

onShow(() => {
  if (uni.getStorageSync('planId')) {
    const id = uni.getStorageSync('planId').id
    inspectionPlanId.value = id
  }
})
</script>

<style lang="scss" scoped>
:deep .wd-cell__wrapper {
  align-items: center;
}

.footer {
  position: fixed;
  bottom: 0;
  width: 100%;
}
</style>
