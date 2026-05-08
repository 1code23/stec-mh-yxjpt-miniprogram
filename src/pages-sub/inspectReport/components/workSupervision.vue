<template>
  <view class="work-supervision-container">
    <view class="work-supervision-item">
      <view class="flex justify-between items-start h8">
        <view class="label-container">
          <image
            src="https://cruise.suog.cn:11000/miniprogram/report/icon1.png"
            class="w3 h3"
          />
          巡检总里程
        </view>
        <wd-tooltip
          placement="top-end"
          :content="`巡检总里程较上${monthOrWeek}${data.sum - data.sumLast >= 0 ? '上升' : '下降'}${Math.abs(data.sum - data.sumLast).toFixed(2)}km`"
        >
          <wd-icon name="info-circle" color="#A0A0AA" size="24rpx" />
        </wd-tooltip>
      </view>
      <view class="flex justify-between h10 items-baseline">
        <view class="label-container">
          <span class="value c-#D356FF">{{ data.sum }}</span>
          km
        </view>
        <view class="c-#878799 font-size-3">
          较上{{ monthOrWeek }}
          <image
            :src="`https://cruise.suog.cn:11000/miniprogram/report/${data.sum - data.sumLast >= 0 ? 'up' : 'down'}.png`"
            class="w3 h2"
          />
        </view>
      </view>
    </view>
    <view class="gap-3 flex">
      <view class="info-container">
        <view class="flex justify-between items-baseline w-full">
          <view class="label-container">
            <image
              src="https://cruise.suog.cn:11000/miniprogram/report/icon2.png"
              class="w3 h3"
            />
            巡检车次
          </view>
          <wd-tooltip
            placement="top-end"
            :content="`巡检车次较上${monthOrWeek}${data.car - data.carLast >= 0 ? '上升' : '下降'}${Math.abs(data.car - data.carLast).toFixed(2)}次`"
          >
            <wd-icon name="info-circle" color="#A0A0AA" size="24rpx" />
          </wd-tooltip>
        </view>
        <view class="flex justify-between h5 items-baseline w-full">
          <view class="label-container">
            <span class="value c-#0072FF">{{ data.car }}</span>
            次
          </view>
          <view class="c-#878799 font-size-3">
            较上{{ monthOrWeek }}
            <image
              :src="`https://cruise.suog.cn:11000/miniprogram/report/${data.car - data.carLast >= 0 ? 'up' : 'down'}.png`"
              class="w3 h2"
            />
          </view>
        </view>
      </view>
      <view class="info-container">
        <view class="flex justify-between items-baseline w-full">
          <view class="label-container">
            <image
              src="https://cruise.suog.cn:11000/miniprogram/report/icon3.png"
              class="w3 h3"
            />
            巡检人次
          </view>
          <wd-tooltip
            placement="top-end"
            :content="`巡检人次较上${monthOrWeek}${data.person - data.personLast >= 0 ? '上升' : '下降'}${Math.abs(data.person - data.personLast).toFixed(2)}次`"
          >
            <wd-icon name="info-circle" color="#A0A0AA" size="24rpx" />
          </wd-tooltip>
        </view>
        <view class="flex justify-between h5 items-baseline w-full">
          <view class="label-container">
            <span class="value c-#00C1C8">{{ data.person }}</span>
            次
          </view>
          <view class="c-#878799 font-size-3">
            较上{{ monthOrWeek }}

            <image
              :src="`https://cruise.suog.cn:11000/miniprogram/report/${data.person - data.personLast >= 0 ? 'up' : 'down'}.png`"
              class="w3 h2"
            />
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    data: any
  }>(),
  {
    data: {},
  },
)

const monthOrWeek = computed(() => {
  return props.data.dateType === 'week' ? '周' : '月'
})
</script>

<style lang="scss" scoped>
.work-supervision-container {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 392rpx;
  padding: 24rpx 16rpx;
  background: #ffffff;
  border-radius: 20rpx;
  box-shadow: 0px 0px 12rpx 0px rgba(222, 222, 222, 0.5);
  .work-supervision-item {
    box-sizing: border-box;
    width: 100%;
    height: 160rpx;
    padding: 24rpx;
    background: linear-gradient(134deg, #eceafe 0%, #f4f3ff 44%, #ececfd 100%);
    border-radius: 20rpx;
  }

  .info-container {
    box-sizing: border-box;
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    height: 160rpx;
    padding: 12rpx;
    background: linear-gradient(134deg, #eaf0fd 0%, #f1f8ff 44%, #e9f3ff 100%);
    border-radius: 20rpx;
  }

  .label-container {
    display: flex;
    flex-direction: row;
    gap: 8rpx;
    align-items: center;
    font-size: 28rpx;
    font-weight: normal;
    color: #0a0a0a;
    .value {
      font-size: 36rpx;
      font-weight: bold;
    }
  }
}
</style>
