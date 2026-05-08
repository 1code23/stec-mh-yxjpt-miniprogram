<template>
  <view class="disease-analysis-container">
    <Analysis :statisticsData="statisticsData" />
    <Details :diseaseAnalysisData="diseaseAnalysisData" :dateType="dateType" />
  </view>
</template>

<script setup lang="ts">
import Analysis from './components/analysis.vue'
import Details from './components/details.vue'
const props = withDefaults(
  defineProps<{
    statisticsData: any
    diseaseAnalysisData: any
    dateType: string
  }>(),
  {
    statisticsData: {},
    diseaseAnalysisData: {},
    dateType: 'week',
  },
)
</script>

<style lang="scss" scoped>
.disease-analysis-container {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 806rpx;
  padding: 24rpx 16rpx;
  background: #ffffff;
  border-radius: 20rpx;
  box-shadow: 0px 0px 12rpx 0px rgba(222, 222, 222, 0.5);
  .block-container {
    width: 136rpx;
    height: 108rpx;
    background: #e1f3ff;
    border: 1px solid #aad8ff;
  }
}
</style>
