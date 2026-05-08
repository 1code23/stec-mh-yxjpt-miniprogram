<template>
  <view class="analysis-container">
    <AnalysisBlock title="病害类型" :value="statisticsData.oriDiseaseCount" top="0" left="0" />
    <AnalysisBlock
      title="数据校验"
      :value="statisticsData.oriDiseaseCheckCount"
      top="0"
      left="184rpx"
    />
    <AnalysisBlock title="病害去重" :value="statisticsData.mergeCount" top="0" left="368rpx" />
    <AnalysisBlock title="病害筛选" :value="statisticsData.customCount" top="0" left="552rpx" />
    <AnalysisBlock title="已派单" :value="statisticsData.ypdCount" top="140rpx" left="184rpx" />
    <AnalysisBlock
      title="已校核"
      :value="statisticsData.checkTrueCount"
      top="140rpx"
      left="368rpx"
    />
    <AnalysisBlock
      title="校核中"
      :value="statisticsData.checkFalseCount"
      top="280rpx"
      left="368rpx"
    />
  </view>
</template>

<script setup lang="ts">
import AnalysisBlock from './analysisBlock.vue'
const props = withDefaults(
  defineProps<{
    statisticsData: any
  }>(),
  {
    statisticsData: {},
  },
)
</script>

<style scoped lang="scss">
.analysis-container {
  position: relative;
  width: 690rpx;
  height: 392rpx;
  background-image: url('https://cruise.suog.cn:11000/miniprogram/report/analysisBg.png');
  background-size: cover;
}
</style>
