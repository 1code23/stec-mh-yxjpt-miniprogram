<template>
  <view class="select-box">
    <my-picker
      label="项目选择"
      v-model="params.projectId"
      :columns="projectList"
      valueKey="id"
      labelKey="name"
      prop="projectId"
      @confirm="selectProject"
    ></my-picker>
    <!-- <wd-calendar
      v-model="params.startDate"
      type="datetime"
      label="开始时间"
      @confirm="handleStartDate"
    />
    <wd-calendar
      v-model="params.endDate"
      type="datetime"
      label="结束时间"
      @confirm="handleEndDate"
    /> -->
    <my-picker
      label="计划选择"
      v-model="params.planId"
      :columns="planList"
      valueKey="id"
      labelKey="name"
      prop="planId"
      @confirm="selectPlan"
    ></my-picker>

    <view class="bottom-box">
      <bottomInspection :planItem="planItem" :planDetail="planDetail" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { inspectionPlanApi, overviewApi, sysUserDiyApi } from '@/api/index'
import MyPicker from '@/components/my-picker/my-picker.vue'
import bottomInspection from './bottomInspection.vue'
import dayjs from 'dayjs'
// 获取当前日期
const now = dayjs()
const projectList = ref([])
const planList = ref([])
const planItem = ref(null)
const planDetail = ref(null) // 计划详情信息
const params: any = reactive({
  projectId: null,
  // startDate: null,
  // endDate: null,
  startDate: now.format('YYYY-MM-DD 00:00:00'),
  endDate: now.format('YYYY-MM-DD 23:59:59'),
  planId: null,
})
onMounted(() => {
  getProjectList()
})
const emit = defineEmits(['updateList', 'updateEquipmentList'])
const getData = (id) => {
  inspectionPlanApi.get({ id }).then((res) => {
    if (res.success && res.result) {
      emit('updateList', res.result?.structureResourceList || [])
      bigScreenPlanById() // 获取计划详情
    }
  })
}
const selectProject = (data) => {
  params.projectId = data.value
  getPlanList()
}

const handleStartDate = ({ value }) => {
  params.startDate = dayjs(value).format('YYYY-MM-DD HH:mm:ss')
  getPlanList()
}
const handleEndDate = ({ value }) => {
  params.endDate = dayjs(value).format('YYYY-MM-DD HH:mm:ss')
  getPlanList()
}
// 获取项目列表
const getProjectList = () => {
  // projectManageApi.list({}).then((res) => {
  sysUserDiyApi.projectsByCurrentUserId({}).then((res) => {
    if (res.success && res.result && res.result.length) {
      projectList.value = res.result
      params.projectId = projectList.value[0].id
      getPlanList()
    }
  })
}
// 获取计划选择
const getPlanList = async () => {
  const res = await inspectionPlanApi.list({
    params: {
      projectList: [params.projectId],
      planStartDate: params.startDate,
      planEndDate: params.endDate,
    },
  })
  if (res.success && res.result) {
    planList.value = res.result.list
    params.planId = planList.value[0].id
    selectPlan({ value: params.planId, selectedItems: planList.value[0] })
  }
}
// 获取病害类型
const selectPlan = (data) => {
  planItem.value = data.selectedItems
  getData(data.value)
}
// 获取计划详情
const bigScreenPlanById = () => {
  overviewApi
    .bigScreenPlanById({
      inspectionPlanId: params.planId,
    })
    .then((res) => {
      if (res.success) {
        planDetail.value = res.result
        const { carList, deviceList } = res.result
        const arr = deviceList.filter((item) => item.deviceTypeCode !== 'qlhxjsb')
        arr.map((item) => (item.icon = 'person'))
        carList.map((item) => (item.icon = 'car'))
        emit('updateEquipmentList', [...arr, ...carList], res.result)
        // emit('updateEquipmentList', [...arr, ...carList], res.result)
      }
    })
}
</script>

<style lang="scss" scoped>
.select-box {
  width: 100%;
  height: auto;
  .bottom-box {
    position: absolute;
    top: 75vh;
    width: 100vw;
    // height: 10vh;
    background: #eeece4;
  }
}
</style>
