<template>
  <view class="index-item-container" @click="handleClick">
    <view class="index-title">{{ title }}</view>
    <view class="index-abbreviation">{{ indexName }}</view>
    <view class="index-chart mt-1">
      <IndexChart :value="Number(avg)" />
    </view>
    <view class="index-max-min">
      <view class="index-max-min-item index-max">
        <view>
          最高
          <span>{{ max }}</span>
        </view>

        <view>
          <image
            src="https://cruise.suog.cn:11000/miniprogram/report/up.png"
            class="w3 h2"
          />
        </view>
      </view>
      <view class="index-max-min-item index-max">
        <view>
          最低
          <span>{{ min }}</span>
        </view>

        <view>
          <image
            src="https://cruise.suog.cn:11000/miniprogram/report/down.png"
            class="w3 h2"
          />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import IndexChart from './indexChart.vue'
const props = withDefaults(
  defineProps<{
    title: string
    indexName: string
    index: string
    max: number | string
    min: number | string
    avg: number | string
  }>(),
  {
    title: '',
    indexName: '',
    index: '',
    max: '',
    min: '',
    avg: '',
  },
)
const emit = defineEmits(['click'])
const handleClick = () => {
  emit('click', props.index)
}
</script>

<style lang="scss" scoped>
.index-item-container {
  flex: 1;
  width: 100%;
  height: 432rpx;
  padding-top: 24rpx;
  // padding-bottom: 24rpx;
  background: linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%);
  border-radius: 16rpx;
  .index-title {
    width: 100%;
    height: 40rpx;
    font-size: 24rpx;
    font-weight: 500;
    line-height: 40rpx;
    color: #0a0a0a;
    text-align: center;
  }
  .index-abbreviation {
    width: 100%;
    height: 40rpx;
    font-size: 28rpx;
    font-weight: bold;
    line-height: 40rpx;
    color: #0a0a0a;
    text-align: center;
  }

  .index-max-min {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 90rpx;
    padding-right: 8rpx;
    padding-left: 8rpx;
    .index-max-min-item {
      box-sizing: border-box;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      width: 100%;
      height: 42rpx;
      padding-right: 16rpx;
      padding-left: 16rpx;
      font-size: 24rpx;
      font-weight: 500;
      color: #0a0a0a;
      background: #ffffff;
      border: 1px solid #f0f2f6;
      border-radius: 8rpx;
      span {
        font-size: 28rpx;
        font-weight: bold;
      }
    }
  }
}
</style>
