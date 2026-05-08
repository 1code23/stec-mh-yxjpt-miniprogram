<template>
  <view class="road-evaluation-container">
    <view class="flex gap-2 justify-between">
      <IndexItem
        class="flex-1"
        title="路面综合评价指数"
        indexName="PQI"
        :max="pqiData.max"
        :min="pqiData.min"
        :avg="pqiData.avg"
        index="pqi"
        @click="handleClick('pqi')"
      />
      <IndexItem
        class="flex-1"
        title="路面损坏状况指数"
        indexName="PCI"
        :max="pciData.max"
        :min="pciData.min"
        :avg="pciData.avg"
        index="pci"
        @click="handleClick('pci')"
      />
      <IndexItem
        class="flex-1"
        title="路面行驶质量指数"
        indexName="RQI"
        :max="rqiData.max"
        :min="rqiData.min"
        :avg="rqiData.avg"
        index="rqi"
        @click="handleClick('rqi')"
      />
    </view>
    <view class="road-evaluation-table">
      <IndexTable :list="selectedList" :selectedIndex="selectedIndex" />
    </view>
  </view>
</template>

<script setup lang="ts">
import IndexItem from './components/indexItem.vue'
import IndexTable from './components/indexTable.vue'
const props = withDefaults(
  defineProps<{
    roadEvaluationData: any
  }>(),
  {
    roadEvaluationData: {},
  },
)
const selectedIndex = ref('pci')
const pciData = computed(() => {
  return props.roadEvaluationData.pci || {}
})
const pqiData = computed(() => {
  return props.roadEvaluationData.pqi || {}
})
const rqiData = computed(() => {
  return props.roadEvaluationData?.rqi || {}
})

const selectedList = computed(() => {
  return props.roadEvaluationData[selectedIndex.value]?.minList || []
})
const handleClick = (index: string) => {
  selectedIndex.value = index
}
</script>

<style scoped>
.road-evaluation-container {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-height: 824rpx;
  padding: 24rpx 16rpx;

  background: #ffffff;
  border-radius: 20rpx;
  box-shadow: 0px 0px 12rpx 0px rgba(222, 222, 222, 0.5);
}
</style>
