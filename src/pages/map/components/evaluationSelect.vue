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
      type="month"
      label="时间选择"
      @confirm="handleStartDate"
    />
  </view>
</template>

<script setup lang="ts">
import { bigScreenEvaluateApi, sysUserDiyApi } from '@/api/index'
import MyPicker from '@/components/my-picker/my-picker.vue'
// import List from '@/utils/花木道路评价示例数据.json'

import dayjs from 'dayjs'
// 获取当前日期
const now = dayjs()
const projectList = ref([])
const params = reactive({
  projectId: null,
  startDate: now.format('YYYY-MM-DD'),
})
onMounted(() => {
  getProjectList()
})
const emit = defineEmits(['updateList'])
const getData = () => {
  console.log('params', params, dayjs(params.startDate).format('YYYY-MM'))
  const time: any = dayjs(params.startDate).format('YYYY-MM')
  const queryParams = {
    projectId: params.projectId,
    // projectId: lib.store().screen.projectId,
    // startDate: `2024-11-01 00:00:00`,
    // endDate: `2024-11-30 23:59:59`,
    startDate: `${time}-01 00:00:00`,
    endDate: `${time}-${new Date(time.split('-')[0], time.split('-')[1], 0).getDate()} 23:59:59`,
    // startDate: `${lib.store().screen.yearMonthValue}-01 00:00:00`,
    // endDate: `${lib.store().screen.yearMonthValue}-${new Date(time.split('-')[0], time.split('-')[1], 0).getDate()} 23:59:59`,
    // lib.store().screen.yearMonthValue
    // 'fieldName': 'pci',
    fieldName: 'iri',
    fieldValue: 70,
  }
  bigScreenEvaluateApi.roadSectionSituation(queryParams).then((res) => {
    if (res.success) {
      const list = res.result
      // const list = [
      //   {
      //     coordinate: '[[[121.58563861,31.35437182],[121.58614762,31.35194517]]]',
      //     evaluateManageId: 1,
      //     facilityId: 1,
      //     facilityName: '杨高路',
      //     id: 1,
      //     iri: 10,
      //     iriLevel: 'D',
      //     pci: 10,
      //     pciLevel: 'D',
      //     pqi: 10,
      //     pqiLevel: 'D',
      //     recordCreateDate: 1732550400000,
      //     recordUpdateDate: 1732550400000,
      //     roadId: 2,
      //     roadLevelName: '',
      //     roadName: '杨高北路',
      //     rqi: 10,
      //     rqiLevel: 'D',
      //     sectionId: 5,
      //     sectionName: '港城路-草高支路',
      //     structureResourceId: 27,
      //     structureResourceName: '上行（港城路-草高支路）',
      //   },
      //   {
      //     coordinate: '[[[121.58524558,31.35434956],[121.58574565,31.3519687]]]',
      //     evaluateManageId: 1,
      //     facilityId: 1,
      //     facilityName: '杨高路',
      //     id: 2,
      //     iri: 20,
      //     iriLevel: 'D',
      //     pci: 20,
      //     pciLevel: 'D',
      //     pqi: 20,
      //     pqiLevel: 'D',
      //     recordCreateDate: 1732550400000,
      //     recordUpdateDate: 1732550400000,
      //     roadId: 2,
      //     roadLevelName: '',
      //     roadName: '杨高北路',
      //     rqi: 20,
      //     rqiLevel: 'D',
      //     sectionId: 5,
      //     sectionName: '港城路-草高支路',
      //     structureResourceId: 28,
      //     structureResourceName: '下行（草高支路-港城路）',
      //   },
      //   {
      //     coordinate: '[[[121.59675647,31.33105174],[121.60027678,31.32496727]]]',
      //     evaluateManageId: 1,
      //     facilityId: 1,
      //     facilityName: '杨高路',
      //     id: 3,
      //     iri: 30,
      //     iriLevel: 'D',
      //     pci: 30,
      //     pciLevel: 'D',
      //     pqi: 30,
      //     pqiLevel: 'D',
      //     recordCreateDate: 1732550400000,
      //     recordUpdateDate: 1732550400000,
      //     roadId: 2,
      //     roadLevelName: '',
      //     roadName: '杨高北路',
      //     rqi: 30,
      //     rqiLevel: 'D',
      //     sectionId: 13,
      //     sectionName: '航津路-庭安路',
      //     structureResourceId: 29,
      //     structureResourceName: '上行（航津路-庭安路）',
      //   },
      // ]
      list.forEach((item: any) => {
        item.lineColor =
          item.iriLevel === 'A'
            ? '#04D87C'
            : item.iriLevel === 'B'
              ? '#038DF6'
              : item.iriLevel === 'C'
                ? '#8D90FF'
                : item.iriLevel === 'D'
                  ? '#E8F0C0'
                  : '#04D87C'
      })
      emit('updateList', list)
    }
  })
  // emit('updateList', List)
}
const selectProject = (data) => {
  params.projectId = data.value
  getData()
}
const handleStartDate = ({ value }) => {
  params.startDate = dayjs(value).format('YYYY-MM-DD HH:mm:ss')
  getData()
}
// 获取项目列表
const getProjectList = () => {
  // projectManageApi.list({}).then((res) => {
  sysUserDiyApi.projectsByCurrentUserId({}).then((res) => {
    if (res.success && res.result && res.result.length) {
      projectList.value = res.result
      params.projectId = projectList.value[0].id
      getData()
    }
  })
}
</script>

<style lang="scss" scoped>
.select-box {
  width: 100%;
  height: auto;
}
</style>
