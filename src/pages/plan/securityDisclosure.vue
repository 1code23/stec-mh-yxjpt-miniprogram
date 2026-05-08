<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-16 11:17:47
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-30 10:41:37
 * @FilePath: \stec-yxjpt-app\src\pages\plan\securityDisclosure.vue
 * @Description: 
 * 
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '安全交底',
  },
}
</route>
<template>
  <view class="">
    <wd-form :model="inspectionPlanExecute">
      <wd-cell-group border>
        <wd-cell title="交底内容" vertical required>
          <wd-textarea v-model="inspectionPlanExecute.content" placeholder="请输入交底内容" />
        </wd-cell>
        <wd-cell title="附件" vertical required>
          <upload-files class="upload-files" v-model:doc-id-list="attachmentIds"></upload-files>
        </wd-cell>
        <wd-cell title="交底照片" vertical required>
          <upload-files class="upload-files" v-model:doc-id-list="imageIds"></upload-files>
        </wd-cell>
      </wd-cell-group>

      <view class="footer">
        <wd-button type="primary" size="large" @click="handleSubmit" block>提交</wd-button>
      </view>
    </wd-form>
  </view>
</template>

<script lang="ts" setup>
import UploadFiles from '@/components/upload-files/upload-files.vue'
import { inspectionPlanApi } from '@/api'

const inspectionPlanId = ref(null)
const attachmentIds = ref([])
const imageIds = ref([])
const inspectionPlanExecute = ref({
  content: '', // 安全交底内容
  attachmentIds: '', // 安全交底附件ids
  imageIds: '', // 安全交底照片ids
})

onShow(() => {
  if (uni.getStorageSync('planId')) {
    const id = uni.getStorageSync('planId').id
    inspectionPlanId.value = id
  }
})
const handleSubmit = () => {
  console.log(inspectionPlanExecute.value)
  if (!inspectionPlanExecute.value.content) {
    uni.showToast({
      title: '请输入交底内容！',
      icon: 'none',
    })
    return
  }

  if (attachmentIds.value.length === 0) {
    uni.showToast({
      title: '请上传附件！',
      icon: 'none',
    })
    return
  }
  if (imageIds.value.length === 0) {
    uni.showToast({
      title: '请上传交底照片！',
      icon: 'none',
    })
    return
  }

  inspectionPlanExecute.value.attachmentIds =
    attachmentIds.value && attachmentIds.value.length ? attachmentIds.value.join(',') : ''
  inspectionPlanExecute.value.imageIds =
    imageIds.value && imageIds.value.length ? imageIds.value.join(',') : ''
  const postForm = {
    inspectionPlanId: inspectionPlanId.value,
    pass: true,
    inspectionPlanExecute: inspectionPlanExecute.value,
  }
  inspectionPlanApi.planSafeCommunication(postForm).then((res) => {
    if (res.success) {
      uni.showToast({
        title: '提交成功',
        icon: 'none',
        duration: 2000,
      })
      uni.redirectTo({
        url: './planDetail?id=' + inspectionPlanId.value,
      })
    }
  })
}
</script>

<style lang="scss" scoped>
.upload-files {
  padding: 20rpx;
}
</style>
