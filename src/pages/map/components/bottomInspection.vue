<!-- 底部巡检 -->
<template>
  <view class="bottom-inspection">
    <view class="name" @click="handleClick">{{ planItem?.name }}</view>
    <view class="plan-list">
      <view class="plan-list-con" v-for="(item, index) in planList" :key="index">
        <view class="label">{{ item?.label }}</view>
        <view class="time">{{ item?.value }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import dayjs from 'dayjs'
const props = defineProps({
  planItem: {
    typ: Number,
    default: null,
  },
  planDetail: {
    type: Object,
    default: () => {},
  },
})
const planList = ref([])
watchEffect(() => {
  if (props.planItem) {
    const { recordCreateDate, realStartDate, realEndDate } = props.planItem
    if (recordCreateDate) {
      planList.value = []

      planList.value.push({
        label: '计划创建',
        value: recordCreateDate ? dayjs(recordCreateDate).format('YYYY-MM-DD HH:mm:ss') : '--',
      })
    }
    if (realStartDate) {
      planList.value.push({
        label: '实际开始时间',
        value: realStartDate ? dayjs(realStartDate).format('YYYY-MM-DD HH:mm:ss') : '--',
      })
    }
    if (realEndDate) {
      planList.value.push({
        label: '实际结束',
        value: realEndDate ? dayjs(realEndDate).format('YYYY-MM-DD HH:mm:ss') : '--',
      })
    }
  }
})
// 点击查看详情
const handleClick = () => {
  uni.navigateTo({
    url: `/pages/map/planDetail/index`,
    success: (res) => {
      res.eventChannel.emit('set_plan_detail', props.planDetail)
    },
  })
}
</script>

<style scoped lang="scss">
.bottom-inspection {
  box-sizing: border-box;
  width: 100%;
  height: auto;
  padding: 20rpx 20rpx 0;
  .name {
    display: inline-block;
    color: #4095e5;
  }
  .plan-list {
    display: flex;
    justify-content: space-between;
    padding-top: 20rpx;
    .plan-list-con {
      position: relative;
      flex: 1;
      height: 100rpx;
      padding-top: 20rpx;
      text-align: center;
      border-top: 1px solid #ccc;
      &:before {
        position: absolute;
        top: -10rpx;
        left: 50%;
        display: inline-block;
        width: 20rpx;
        height: 20rpx;
        content: '';
        background-color: #4095e5;
        border: 1px solid #4095e5;
        border-radius: 50%;
        transform: translateX(-50%);
      }
      .label,
      .time {
        font-size: 22rpx;
        line-height: 40rpx;
      }
    }
  }
}
</style>
