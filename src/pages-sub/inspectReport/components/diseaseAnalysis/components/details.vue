<template>
  <view class="analysis-container">
    <view class="analysis-item">
      <view class="flex justify-between items-start h8">
        <view class="label-container">
          <image
            src="https://cruise.suog.cn:11000/miniprogram/report/icon3.png"
            class="w3 h3"
          />
          高风险病害
        </view>
        <wd-tooltip
          placement="top-end"
          :content="`高风险病害较上${monthOrWeek}${data.totalUpOrDownStr}${data.totalUpOrDownValue}个`"
        >
          <wd-icon name="info-circle" color="#A0A0AA" size="24rpx" />
        </wd-tooltip>
      </view>
      <view class="flex justify-between h10 items-baseline">
        <view class="label-container">
          <span class="value c-#D356FF">{{ data.total }}</span>
          个
        </view>
        <view class="c-#878799 font-size-3">
          较上{{ monthOrWeek }}
          <image
            :src="`https://cruise.suog.cn:11000/miniprogram/report/${data.totalUpOrDown}.png`"
            class="w3 h2"
          />
        </view>
      </view>
    </view>
    <view class="analysis-item2 mt-3 gap-3 flex">
      <view class="info-container">
        <view class="flex justify-between items-baseline w-full">
          <view class="label-container">
            <image
              src="https://cruise.suog.cn:11000/miniprogram/report/icon5.png"
              class="w3 h3"
            />
            未处置高风险病害
          </view>
          <wd-tooltip
            placement="top-end"
            :content="`未处置高风险病害较上${monthOrWeek}${data.unfixedCountUpOrDownStr}${data.unfixedCountUpOrDownValue}个`"
          >
            <wd-icon name="info-circle" color="#A0A0AA" size="24rpx" />
          </wd-tooltip>
        </view>
        <view class="flex justify-between h7 items-baseline w-full">
          <view class="label-container">
            <span class="value c-#0072FF">{{ data.unfixedCount }}</span>
            次
          </view>
          <view class="c-#878799 font-size-3">
            较上{{ monthOrWeek }}
            <image
              :src="`https://cruise.suog.cn:11000/miniprogram/report/${data.unfixedCountUpOrDown}.png`"
              class="w3 h2"
            />
          </view>
        </view>
      </view>
      <view class="info-container pt-2">
        <view class="flex justify-between items-baseline w-full">
          <view class="label-container">
            <image
              src="https://cruise.suog.cn:11000/miniprogram/report/icon6.png"
              class="w3 h3"
            />
            高风险病害处置时效
          </view>
          <wd-tooltip
            placement="top-end"
            :content="`高风险病害处置时效较上${monthOrWeek}${data.repairTimeUpOrDownStr}${data.repairTimeUpOrDownValue}分钟`"
          >
            <wd-icon name="info-circle" color="#A0A0AA" size="24rpx" />
          </wd-tooltip>
        </view>
        <view class="flex justify-between h10 items-baseline w-full">
          <view class="label-container">
            <span class="value c-#00C1C8">{{ data.repairTime }}</span>
            min
          </view>
          <view class="c-#878799 font-size-3">
            较上{{ monthOrWeek }}

            <image
              :src="`https://cruise.suog.cn:11000/miniprogram/report/${data.repairTimeUpOrDown}.png`"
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
    diseaseAnalysisData: any
    dateType: string
  }>(),
  {
    diseaseAnalysisData: {},
    dateType: 'week',
  },
)

const monthOrWeek = computed(() => {
  return props.dateType === 'week' ? '周' : '月'
})

const data = ref({
  total: 0,
  totalUpOrDown: '',
  totalUpOrDownStr: '',
  totalUpOrDownValue: 0,
  unfixedCount: 0,
  unfixedCountUpOrDown: '',
  unfixedCountUpOrDownStr: '',
  unfixedCountUpOrDownValue: 0,
  repairTime: 0,
  repairTimeUpOrDown: '',
  repairTimeUpOrDownStr: '',
  repairTimeUpOrDownValue: 0,
})
watchEffect(() => {
  const thisCycleData = props.diseaseAnalysisData?.thisCycleData || {}
  const lastCycleData = props.diseaseAnalysisData?.lastCycleData || {}

  const totalUpOrDownValue = thisCycleData.totalCount - lastCycleData.totalCount
  data.value.total = thisCycleData.totalCount ?? '-'
  data.value.totalUpOrDown = totalUpOrDownValue >= 0 ? 'up' : 'down'
  data.value.totalUpOrDownStr = totalUpOrDownValue >= 0 ? '上升' : '下降'
  data.value.totalUpOrDownValue = Math.abs(totalUpOrDownValue)

  const unfixedCountValue = thisCycleData.unfixedCount - lastCycleData.unfixedCount
  data.value.unfixedCount = thisCycleData.unfixedCount ?? '-'
  data.value.unfixedCountUpOrDown = unfixedCountValue >= 0 ? 'up' : 'down'
  data.value.unfixedCountUpOrDownStr = unfixedCountValue >= 0 ? '上升' : '下降'
  data.value.unfixedCountUpOrDownValue = Math.abs(unfixedCountValue)

  const repairTimeValue = thisCycleData.repairTime - lastCycleData.repairTime
  data.value.repairTime = thisCycleData.repairTime ?? '-'
  data.value.repairTimeUpOrDown = repairTimeValue >= 0 ? 'up' : 'down'
  data.value.repairTimeUpOrDownStr = repairTimeValue >= 0 ? '上升' : '下降'
  data.value.repairTimeUpOrDownValue = Math.abs(repairTimeValue)
})
</script>

<style lang="scss" scoped>
.analysis-container {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  // height: 392rpx;
  .analysis-item {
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
    justify-content: center;
    padding-right: 16rpx;
    padding-left: 16rpx;
    background: linear-gradient(134deg, #eaf0fd 0%, #f1f8ff 44%, #e9f3ff 100%);
    border-radius: 20rpx;
  }

  .label-container {
    display: flex;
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
