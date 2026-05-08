<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-04 15:39:18
 * @LastEditors: qianlong
 * @LastEditTime: 2025-04-30 15:25:20
 * @FilePath: \stec-yxjpt-app\src\pages\plan\planDetail.vue
 * @Description: 
 * 
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '计划信息',
  },
}
</route>
<template>
  <view class="pb-15 plan-detail">
    <uni-section title="基本信息"></uni-section>
    <wd-cell title="计划名称" :value="postForm.name"></wd-cell>
    <wd-cell title="计划编码" title-width="100px" :value="postForm.code" />
    <wd-cell title="专业类型" :value="getNameByCode(postForm.professionType, 'jhbh_zylx')" />
    <wd-cell title="巡检类型" :value="getNameByCode(postForm.inspectionType, 'jhb_xjlx')" />
    <wd-cell title="封闭类型" :value="getNameByCode(postForm.closeType, 'jhb_fblx')" />
    <wd-cell title="作业类型" :value="getNameByCode(postForm.workType, 'jhb_zylx')" />
    <wd-cell title="紧急程度" :value="getNameByCode(postForm.urgentLevel, 'rwb_jjcd')" />
    <wd-cell title="巡检路线" :value="postForm.inspectionRoadName" />
    <wd-cell
      title="计划开始时间"
      :value="dayjs(postForm.planStartDate).format('YYYY-MM-DD HH:mm:ss')"
    />
    <wd-cell
      title="计划结束时间"
      :value="dayjs(postForm.planEndDate).format('YYYY-MM-DD HH:mm:ss')"
    />
    <wd-cell title="创建人" :value="postForm.createUserName" />
    <wd-cell title="校核人" :value="postForm.approvalUserName" />
    <wd-cell title="关联巡检任务">
      <view v-for="task in postForm.inspectionTaskList" :key="task" class="custom-value">
        <view>{{ task.code }}</view>
        <view>{{ task.name }}</view>
      </view>
    </wd-cell>
    <wd-cell title="备注" :value="postForm.remark" />
    <uni-section title="人员信息"></uni-section>
    <wd-cell-group v-for="person in postForm.personList" :name="person.name" :key="person">
      <wd-cell :title="person.roleName" :value="person.userName" />
    </wd-cell-group>
    <wd-cell title="人员信息备注" :value="postForm.inspectionPlanPersonRemark" />
    <uni-section title="车辆信息"></uni-section>
    <wd-collapse v-model="collapse" accordion>
      <wd-collapse-item
        v-for="car in postForm.carList"
        :key="car"
        :title="car.carName"
        :name="car.carName"
      >
        <wd-cell title="车辆类别" :value="car.carType" />
        <wd-cell title="作业车辆" :value="car.carName" />
      </wd-collapse-item>
    </wd-collapse>
    <wd-cell title="车辆信息备注" :value="postForm.inspectionPlanCarRemark" />

    <uni-section title="设备信息"></uni-section>
    <wd-cell-group v-for="device in postForm.deviceList" :name="device.name" :key="device">
      <wd-cell title="设备类别" :value="device.deviceTypeName" />
      <wd-cell title="作业设备" :value="device.deviceName" />
    </wd-cell-group>
    <wd-cell title="设备信息备注" :value="postForm.inspectionPlanDeviceRemark" />
    <uni-section title="检查内容"></uni-section>
    <wd-collapse
      v-if="postForm.assetList && postForm.assetList.length"
      v-model="collapse"
      accordion
    >
      <wd-collapse-item
        v-for="asset in postForm.assetList"
        :key="asset"
        :title="asset.assetcName"
        :name="asset.assetcName"
      >
        <wd-cell title="专业类型" :value="asset.professionTypeName" />
        <wd-cell title="资产类型" :value="asset.assetTypeName" />
        <wd-cell title="所属路格" :value="asset.structureResourceName" />
        <wd-cell title="所属道路" :value="asset.affiliatedRoadName" />
        <wd-cell title="所属车道" :value="asset.lane" />
        <wd-cell title="所在位置" :value="asset.coordinate" />
      </wd-collapse-item>
    </wd-collapse>
    <uni-section title="安全交底"></uni-section>
    <wd-cell title="安全交底状态" :value="getNameByCode(postForm.status, 'jhb_jhzt')" />
    <view v-if="['ywc', 'yaqjd', 'zxz'].includes(postForm.status)">
      <wd-cell
        title="安全交底时间"
        :value="
          inspectionPlanExecute.realStartDate
            ? dayjs(inspectionPlanExecute.realStartDate).format('YYYY-MM-DD HH:mm:ss')
            : ''
        "
      />
      <wd-cell title="交底内容" :value="inspectionPlanExecute.content" />
      <wd-cell-group title="附件">
        <upload-files
          class="upload-files"
          v-model:doc-id-list="inspectionPlanExecute.attachmentList"
          readOnly
        ></upload-files>
      </wd-cell-group>
      <wd-cell-group title="交底照片">
        <upload-files
          class="upload-files"
          v-model:doc-id-list="inspectionPlanExecute.imgList"
          readOnly
        ></upload-files>
      </wd-cell-group>
    </view>

    <view style="bottom: 20rpx; width: 100%" class="position-fixed flex justify-center">
      <view
        v-for="(button, index) in buttonList.filter((_) => _.status === postForm.status)"
        :key="index"
        class="mr-5 ml-5"
      >
        <wd-button
          @click="button.click"
          size="medium"
          :round="false"
          :type="button.type || 'primary'"
        >
          {{ button.name }}
        </wd-button>
      </view>
    </view>

    <wd-popup
      v-if="showPopUp"
      v-model="showPopUp"
      custom-style="padding: 30px 40px;width: 60%;text-align: center"
      @close="handleClose"
    >
      <view style="margin-bottom: 40rpx; color: #333333">请阅读完以下内容：安全交底</view>
      <security-disclosure-button @handleClose="startWork"></security-disclosure-button>
    </wd-popup>

    <wd-message-box selector="wd-message-box-slot">
      <wd-textarea
        custom-class="custom-textarea-class"
        v-model="cause"
        placeholder="请填写退回原因"
      />
    </wd-message-box>
  </view>
</template>

<script setup>
import { inspectionPlanApi, inspectionPlanExecuteApi } from '@/api'
import { getNameByCode } from '@/utils'
import dayjs from 'dayjs'
import securityDisclosureButton from './components/securityDisclosureButton.vue'
import UploadFiles from '@/components/upload-files/upload-files.vue'
// import UniSection from '@/components/uni-section/uni-section.vue'
import lib from '@/utils/lib'
import { useMessage, useToast } from 'wot-design-uni'
const message = useMessage()
const message2 = useMessage('wd-message-box-slot')
const toast = useToast()
const postForm = ref({})
const inspectionPlanExecute = ref({})
const collapse = ref('')
const showPopUp = ref(false)
const cause = ref('')

const buttonList = reactive([
  {
    name: '接单',
    status: 'ysh',
    click: () => {
      // 接单
      message
        .confirm('是否接单？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        .then(() => {
          const params = { inspectionPlanId: postForm.value.id, pass: true, inspectionPlanBack: {} }
          handleTakeOrder(params)
        })
        .catch(() => {})
    },
  },
  {
    name: '退回',
    status: 'ysh',
    type: 'info',
    click: () => {
      message2
        .confirm({
          title: '退回原因',
          beforeConfirm: ({ resolve }) => {
            cause.value ? resolve(true) : toast.warning('请填写退回原因')
          },
        })
        .then(() => {
          const params = {
            inspectionPlanId: postForm.value.id,
            pass: false,
            inspectionPlanBack: { cause: cause.value },
          }
          handleTakeOrder(params)
        })
        .catch(() => {})
    },
  },
  {
    name: '安全交底',
    status: 'yjd',
    click: () => {
      goSecurityDisclosure(postForm.value.id)
    },
  },
  {
    name: '开始作业',
    status: 'yaqjd',
    click: () => {
      showPopUp.value = true
    },
  },
  {
    name: '作业详情',
    status: 'zxz',
    click: () => {
      goWorkDetail(postForm.value.id)
    },
  },
  {
    name: '结束作业',
    status: 'zxz',
    click: () => {
      goEndWork(postForm.value.id)
    },
  },
])

function getDetail(id) {
  uni.showLoading({
    title: '加载中...',
    mask: true,
  })
  inspectionPlanApi.get({ id }).then((response) => {
    if (response.success) {
      postForm.value = response.result
      if (['ywc', 'yaqjd', 'zxz'].includes(postForm.value.status)) {
        getPlanExecuteInfo(id)
      }
    }
    uni.hideLoading()
  })
}

function getPlanExecuteInfo(id) {
  uni.showLoading({
    title: '加载中...',
    mask: true,
  })
  inspectionPlanExecuteApi.get({ id }).then((response) => {
    if (response.success) {
      inspectionPlanExecute.value.realStartDate = response.result.realStartDate
      inspectionPlanExecute.value.content = response.result.content
      if (response.result.attachmentIds) {
        inspectionPlanExecute.value.attachmentList = response.result.attachmentIds.split(',')
      }
      if (response.result.imageIds) {
        inspectionPlanExecute.value.imgList = response.result.imageIds.split(',')
      }
    }
    uni.hideLoading()
  })
}

function goSecurityDisclosure(id) {
  uni.navigateTo({
    url: './securityDisclosure?id=' + id,
  })
}

function goWorkDetail(id) {
  const projectId = postForm.value.projectIds.split(',')[0]
  uni.navigateTo({
    url: `/pages/plan/workDetail?id=${id}&projectId=${projectId}`,
  })
}

function goEndWork(id) {
  uni.navigateTo({
    url: './endWork?id=' + id,
  })
}

function startWork() {
  inspectionPlanApi
    .inspectionPlanStartExecute({ pass: true, inspectionPlanId: postForm.value.id })
    .then((res) => {
      if (res.success) {
        uni.navigateTo({
          url: './workDetail?id=' + postForm.value.id,
        })
      }
    })
    .finally(() => {
      showPopUp.value = false
    })
}

function handleClose() {
  showPopUp.value = false
}

const initData = () => {
  console.log(111, uni.getStorageSync('planId'))
  if (uni.getStorageSync('planId')) {
    const id = uni.getStorageSync('planId').id
    getDetail(id)
  }
}

const handleTakeOrder = async (params) => {
  uni.showLoading({
    title: '提交中...',
    mask: true,
  })
  console.log(params)
  try {
    const { message } = await lib.api.inspectionPlanApi.inspectionPlanTakeOrder(params)
    toast.success(message)
    // 刷新当前页面
    initData()
  } catch (error) {
    toast.warning(error)
  } finally {
    uni.hideLoading()
  }
}

onBackPress((option) => {
  uni.switchTab({
    url: '/pages/plan/index',
  })
  return true
})

onShow(() => {
  initData()
})
</script>

<style lang="scss" scoped>
.plan-detail {
  background: #f8f8f8;

  .upload-files {
    padding: 0 20rpx;
  }
}

:deep .wd-cell__right {
  flex: 2;
}
// .uni-section {
//   background-color: #80ffff;
// }

:deep(.custom-textarea-class) {
  display: block;
  height: 50rpx;
}
</style>
