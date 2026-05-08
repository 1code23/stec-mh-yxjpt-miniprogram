<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '计划详情',
  },
}
</route>
<template>
  <view>
    <uni-section title="基本信息"></uni-section>
    <wd-cell title="计划名称" :value="planDetail?.name || '--'"></wd-cell>
    <wd-cell title="计划编码" :value="planDetail?.code || '--'"></wd-cell>
    <wd-cell
      title="专业类型"
      :value="getNameByCode(planDetail?.professionType, 'jhbh_zylx') || '--'"
    ></wd-cell>
    <wd-cell
      title="紧急程度"
      :value="getNameByCode(planDetail?.urgentLevel, 'jhb_jjcd') || '--'"
    ></wd-cell>
    <wd-cell
      title="巡检方式"
      :value="getNameByCode(planDetail?.inspectionMethod, 'jhb_xjfs') || '--'"
    ></wd-cell>
    <wd-cell
      title="计划起止时间"
      :value="`${planDetail?.planStartDate ? dayjs(planDetail.planStartDate).format('YYYY-MM-DD HH:mm:ss') : '--'}~${
        planDetail?.planEndDate ? dayjs(planDetail.planEndDate).format('YYYY-MM-DD HH:mm:ss') : '--'
      }`"
    ></wd-cell>
    <wd-cell
      title="实际起止时间"
      :value="`${planDetail?.realStartDate ? dayjs(planDetail.realStartDate).format('YYYY-MM-DD HH:mm:ss') : '--'}~${
        planDetail?.realEndDate ? dayjs(planDetail.realEndDate).format('YYYY-MM-DD HH:mm:ss') : '--'
      }`"
    ></wd-cell>
    <wd-cell title="巡检车辆" :value="planDetail?.carNames || '--'"></wd-cell>
    <wd-cell title="巡检设备名称" :value="planDetail?.deviceNames || '--'"></wd-cell>
    <wd-cell title="巡检人员" :value="planDetail?.personNames || '--'"></wd-cell>
  </view>
</template>

<script setup>
import { getNameByCode } from '@/utils'
import { ref, reactive } from 'vue'
import { overviewApi } from '@/api/index'
import dayjs from 'dayjs'
const planDetail = ref(null)
onMounted(() => {
  const instance = getCurrentInstance().proxy
  const eventChannel = instance.getOpenerEventChannel()
  eventChannel.on('set_plan_detail', (data) => {
    console.log('set_plan_detail', data)
    planDetail.value = data
  })
})
</script>

<style scoped lang="scss"></style>
