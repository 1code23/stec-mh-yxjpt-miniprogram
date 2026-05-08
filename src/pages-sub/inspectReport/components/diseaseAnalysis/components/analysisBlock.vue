<template>
  <view class="block-container" :style="{ top: top, left: left }">
    <view class="block-title">{{ title }}</view>
    <view class="block-value">
      {{ value ?? '-' }}
      <span class="unit">条</span>
    </view>
  </view>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  value: number | string
  top: string
  left: string
}>()
</script>

<style lang="scss" scoped>
.block-container {
  position: absolute;
  box-sizing: border-box;
  // border: 1px solid #aad8ff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 138rpx;
  height: 110rpx;
  padding-top: 12rpx;
  padding-bottom: 12rpx;

  .block-title {
    font-size: 28rpx;
    color: #0a0a0a;
    text-align: center;
  }
  .block-value {
    display: flex;
    align-items: baseline;
    justify-content: center;
    font-size: 32rpx;
    font-weight: bold;
    color: #0a0a0a;
    text-align: center;
    .unit {
      font-size: 24rpx;
      font-weight: normal;
    }
  }
}
</style>
