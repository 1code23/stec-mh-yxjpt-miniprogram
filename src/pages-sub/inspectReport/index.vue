<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '巡检智报',
  },
}
</route>
<template>
  <view class="inspect-report-container relative">
    <view class="inspect-report-top">
      <wd-picker
        :columns="projectList"
        label-key="name"
        value-key="id"
        placeholder="请选择项目"
        v-model="projectId"
        @confirm="handleConfirm"
      />
      <wd-row :gutter="2">
        <wd-col :span="6">
          <view class="mt-2">
            <wd-picker
              :columns="dateTypeColumns"
              placeholder="请选择时间类型"
              v-model="dateTypeValue"
              @confirm="handleConfirm"
            />
          </view>
        </wd-col>
        <wd-col :span="18">
          <view class="mt-2">
            <wd-calendar
              v-model="dateValue"
              @confirm="handleConfirm"
              :type="dateTypeValue"
              :first-day-of-week="1"
              :display-format="displayFormat"
            />
          </view>
        </wd-col>
      </wd-row>
      <TitleLine title="作业监管" />
    </view>

    <view class="w-full box-border pl-2 pr-2">
      <WorkSupervision :data="supervisionData" />
    </view>
    <TitleLine title="病害分析" />
    <view class="w-full box-border pl-2 pr-2">
      <DiseaseAnalysis
        :statisticsData="statisticsData"
        :diseaseAnalysisData="diseaseAnalysisData"
        :dateType="dateTypeValue"
      />
    </view>
    <TitleLine title="道路评价" />
    <view class="w-full box-border pl-2 pr-2">
      <RoadEvaluation :roadEvaluationData="roadEvaluationData" />
    </view>
  </view>
</template>

<script lang="ts" setup>
import TitleLine from './components/TitleLine.vue'
import WorkSupervision from './components/workSupervision.vue'
import DiseaseAnalysis from './components/diseaseAnalysis/index.vue'
import RoadEvaluation from './components/roadEvaluation/index.vue'
import lib from '@/utils/lib'
import dayjs from 'dayjs'

const projectId = ref('')
const dateValue = ref(dayjs().valueOf())
const startDate = ref('')
const endDate = ref('')
const dateTypeColumns = ref([
  { label: '按周', value: 'week' },
  { label: '按月', value: 'month' },
])
const dateTypeValue = ref('week')
const supervisionData = ref({})
const statisticsData = ref({})
const diseaseAnalysisData = ref({})
const diseaseCountData = ref({})
const roadEvaluationData = ref({})
watchEffect(() => {
  if (dateTypeValue.value === 'week') {
    startDate.value = dayjs(dateValue.value)
      .startOf('week')
      .add(1, 'day')
      .format('YYYY-MM-DD 00:00:00')
    endDate.value = dayjs(dateValue.value).endOf('week').add(1, 'day').format('YYYY-MM-DD 23:59:59')
  } else {
    startDate.value = dayjs(dateValue.value).startOf('month').format('YYYY-MM-DD 00:00:00')
    endDate.value = dayjs(dateValue.value).endOf('month').format('YYYY-MM-DD 23:59:59')
  }
})

// 获取项目列表
const projectList = ref([])
const getProjectList = async () => {
  const res = await lib.api.sysUserDiyApi.projectsByCurrentUserId({})
  if (res.success && res.result && res.result.length) {
    projectList.value = res.result
    projectId.value = res.result[0].id
  }
}

const handleConfirm = async (val) => {
  console.log(val, dateTypeValue.value, projectId.value, dateValue.value)

  await nextTick()
  getData()
}

const displayFormat = (item) => {
  if (dateTypeValue.value === 'week') {
    const startDay = dayjs(item).startOf('week').add(1, 'day').format('YYYY年MM月DD日')
    const endDay = dayjs(item).endOf('week').add(1, 'day').format('YYYY年MM月DD日')
    return `${startDay}~${endDay}`
  } else {
    const startDay = dayjs(item).format('YYYY年MM月')
    return `${startDay}`
  }
}

const getData = () => {
  console.log('startDate', startDate.value)
  console.log('endDate', endDate.value)
  console.log('projectId', projectId.value)
  supervisionData.value = {
    sum: 0,
    person: 0,
    car: 0,
    sumLast: 0,
    personLast: 0,
    carLast: 0,
    dateType: dateTypeValue.value,
  }
  lib.api.overviewApi
    .inspectionIntelligence({
      dateType: dateTypeValue.value,
      projectId: projectId.value,
      startDate: startDate.value,
      endDate: endDate.value,
    })
    .then((res) => {
      console.log(res)

      if (res.success) {
        const result = res.result
        supervisionData.value = {
          sum: result.thisCycleData.lengthSum,
          person: result.thisCycleData.inspectionPlanPersonCount,
          car: result.thisCycleData.inspectionPlanCarCount,
          sumLast: result.lastCycleData.lengthSum,
          personLast: result.lastCycleData.inspectionPlanPersonCount,
          carLast: result.lastCycleData.inspectionPlanCarCount,
          dateType: dateTypeValue.value,
        }
      }
    })

  lib.api.overviewApi
    .diseaseProcessStatistics({
      projectId: projectId.value,
      startDate: startDate.value,
      endDate: endDate.value,
    })
    .then((res) => {
      if (res.success) {
        statisticsData.value = res.result
      }
    })

  // 病害分析详情
  lib.api.bigScreenDiseaseApi
    .compareHighRiskDiseaseCount({
      projectId: projectId.value,
      startDate: startDate.value,
      endDate: endDate.value,
      dateType: dateTypeValue.value,
    })
    .then((res) => {
      if (res.success) {
        diseaseAnalysisData.value = res.result
      }
    })

  lib.api.bigScreenDiseaseApi
    .diseaseCount({
      projectId: projectId.value,
      startDate: startDate.value,
      endDate: endDate.value,
    })
    .then((res) => {
      if (res.success) {
        diseaseCountData.value = res.result
      }
    })

  lib.api.overviewApi
    .roadEvaluate({
      projectId: projectId.value,
      startDate: startDate.value,
      endDate: endDate.value,
    })
    .then((res) => {
      if (res.success) {
        roadEvaluationData.value = res.result
      }
    })
}

onMounted(async () => {
  await getProjectList()
  getData()
})
</script>

<style lang="scss">
.inspect-report-container {
  padding-bottom: 20rpx;
  background: #eeeeee;

  .inspect-report-top {
    --wot-color-white: transparent;
    --wot-calendar-selected-color: #ffffff;
    --wot-button-primary-color: #ffffff;
    --wot-cell-value-color: #ffffff;
    --wot-cell-arrow-color: #ffffff;

    padding: 16rpx;
    background: linear-gradient(180deg, #6298de 0%, #f4f5f9 100%);
    .wd-picker {
      --wot-cell-value-color: #ffffff;
      --wot-cell-wrapper-padding: 8rpx;
      height: 56rpx;
      border: 1px solid #9dc5ff;
      border-radius: 10rpx;
    }

    .wd-calendar {
      border: 1px solid #9dc5ff;
      border-radius: 10rpx;
      --wot-cell-wrapper-padding: 8rpx;
      .wd-calendar__value {
        white-space: nowrap;
      }
    }
  }
}
</style>
