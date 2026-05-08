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
    <wd-calendar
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
    />
    <my-tree-picker
      :disabled="!params.projectId"
      disabled-placeholder="请先选择项目"
      prop="assetTypeId"
      title="资产类型"
      :list="assetList"
      v-model="params.assetTypeId"
      :name="params.assetType"
      @confirm="selectAsset"
    ></my-tree-picker>
    <my-tree-picker
      :disabled="!params.assetTypeId"
      disabled-placeholder="请先选择资产类型"
      prop="diseaseTypeId"
      title="病害类型"
      :list="diseaseTypeList"
      v-model="params.diseaseTypeId"
      :name="params.diseaseType"
      @confirm="selectDisease"
    ></my-tree-picker>
  </view>
</template>

<script setup lang="ts">
import { assetcApi, diseaseTypeApi, bigScreenDiseaseApi, sysUserDiyApi } from '@/api/index'
import MyPicker from '@/components/my-picker/my-picker.vue'
import MyTreePicker from '@/components/my-tree-picker/my-tree-picker.vue'
import { treeListUtil } from '@/utils'
import dayjs from 'dayjs'
// 获取当前日期
const now = dayjs()
const projectList = ref([])
const assetList = ref([])
const diseaseTypeList = ref([])
const params = reactive({
  projectId: null,
  // startDate: now.startOf('year').format('YYYY-MM-DD 00:00:00'),
  // endDate: now.format('YYYY-MM-DD 23:59:59'),
  startDate: now.startOf('day').format('YYYY-MM-DD 00:00:00'),
  endDate: now.endOf('day').format('YYYY-MM-DD 23:59:59'),
  assetTypeId: null,
  assetType: '',
  diseaseTypeId: null,
  diseaseType: '',
})
onMounted(() => {
  getProjectList()
})
const emit = defineEmits(['updateList'])
const getData = () => {
  const curParams = {
    params: {
      checkStatus: true,
      professionType: 'sz',
      statusList: ['ywx', 'wwx', '-1'],
      projectId: params.projectId,
      startDate: params.startDate,
      endDate: params.endDate,
      assetTypeId: params.assetTypeId,
      diseaseTypeId: params.diseaseTypeId,
    },
  }
  console.log('curParams', curParams, 'params', params)

  bigScreenDiseaseApi.bigScreeDiseaseList(curParams).then((res) => {
    if (res.success && res.result) {
      emit('updateList', res.result.list)
    }
  })
}
const selectProject = (data) => {
  if (data.value !== params.projectId) {
    params.projectId = data.value
    params.assetTypeId = null
    params.assetType = ''
    params.diseaseTypeId = null
    params.diseaseType = ''
    getAssetList()
    getData()
  }
}
const selectAsset = (data) => {
  params.diseaseTypeId = null
  params.diseaseType = ''
  diseaseTypeList.value = []
  if (data.length) {
    params.assetTypeId = data[0].id
    params.assetType = data[0].name
    getDiseaseTypeList(params.assetTypeId)
  } else {
    params.assetTypeId = null
    params.assetType = ''
  }
  getData()
}

const selectDisease = (data) => {
  if (data.length) {
    params.diseaseTypeId = data[0].id
    params.diseaseType = data[0].name
  } else {
    params.diseaseTypeId = null
    params.diseaseType = ''
  }
  getData()
}
const handleStartDate = ({ value }) => {
  // params.startDate = dayjs(value).format('YYYY-MM-DD HH:mm:ss')
  const selectedStartDate = dayjs(value)
  params.startDate = selectedStartDate.format('YYYY-MM-DD HH:mm:ss')

  // 如果结束日期已设置，检查是否超过30天
  if (params.endDate) {
    const endDate = dayjs(params.endDate)
    const daysDiff = endDate.diff(selectedStartDate, 'day')

    if (daysDiff > 30) {
      // 自动调整结束日期为开始日期+30天
      params.endDate = selectedStartDate.add(30, 'day').endOf('day').format('YYYY-MM-DD HH:mm:ss')
      uni.showToast({
        icon: 'none',
        title: '日期范围不能超过30天，已自动调整结束日期',
      })
    }
  }

  getData()
}
const handleEndDate = ({ value }) => {
  // params.endDate = dayjs(value).format('YYYY-MM-DD HH:mm:ss')
  const selectedEndDate = dayjs(value)
  params.endDate = selectedEndDate.format('YYYY-MM-DD HH:mm:ss')

  // 如果开始日期已设置，检查是否超过30天
  if (params.startDate) {
    const startDate = dayjs(params.startDate)
    const daysDiff = selectedEndDate.diff(startDate, 'day')

    if (daysDiff > 30) {
      // 自动调整开始日期为结束日期-30天
      params.startDate = selectedEndDate
        .subtract(30, 'day')
        .startOf('day')
        .format('YYYY-MM-DD HH:mm:ss')
      uni.showToast({
        icon: 'none',
        title: '日期范围不能超过30天，已自动调整开始日期',
      })
    }
  }

  getData()
}
// 获取项目列表
const getProjectList = () => {
  // projectManageApi.list({}).then((res) => {
  //   if (res.success && res.result) {
  // projectList.value = res.result.list
  // params.projectId = projectList.value[0].id
  // getData()
  //   }
  // })
  sysUserDiyApi.projectsByCurrentUserId({}).then((res) => {
    if (res.success && res.result && res.result.length) {
      projectList.value = res.result
      params.projectId = projectList.value[0].id
      getAssetList()
      getData()
    }
  })
}
// 获取资产类型
const getAssetList = async () => {
  const res = await assetcApi.diyList({
    params: { projectId: params.projectId, professionType: 'sz' },
  })
  assetList.value = treeListUtil(res.result.list)
}
// 获取病害类型
const getDiseaseTypeList = async (assetTypeId) => {
  const res = await diseaseTypeApi.list({
    assetTypeId,
    professionType: 'sz',
  })
  diseaseTypeList.value = treeListUtil(res.result)
}
</script>

<style lang="scss" scoped>
.select-box {
  width: 100%;
  height: auto;
}
</style>
