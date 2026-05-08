<template>
  <view class="title-line">{{ title }}</view>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
}>()
</script>

<style lang="scss" scoped>
.title-line {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  padding: 24rpx 32rpx;
  font-size: 36rpx;
  color: #0a0a0a;

  &::before {
    position: absolute;
    top: 50%;
    left: 16rpx;
    width: 8rpx;
    height: 32rpx;
    content: '';
    background: #005aba;
    border-radius: 2px;
    transform: translateY(-50%);
  }
}
</style>
