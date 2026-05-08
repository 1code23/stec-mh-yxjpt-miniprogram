<template>
  <view class="index-chart-container">
    <l-echart ref="chartRef" class="w-full h-50 relative" :isDisableScroll="false"></l-echart>
  </view>
</template>

<script setup lang="ts">
import lEchart from '../../../../uni_modules/lime-echart/components/l-echart/l-echart.vue'
const props = withDefaults(
  defineProps<{
    value: number
  }>(),
  {
    value: 0,
  },
)
const echarts = require('../../../../uni_modules/lime-echart/static/echarts.min.js')

const chartRef = ref(null)
const option = {
  series: [
    {
      type: 'gauge',
      center: ['50%', '50%'],
      startAngle: 180,
      endAngle: 0,
      min: 0,
      max: 100,
      splitNumber: 5,
      itemStyle: {
        color: '#689FFC',
        shadowColor: 'rgba(0,138,255,0.45)',
        shadowBlur: 10,
        shadowOffsetX: 2,
        shadowOffsetY: 2,
      },
      progress: {
        show: true,
        roundCap: true,
        width: 12,
      },
      pointer: {
        show: false,
      },
      axisLine: {
        roundCap: true,
        lineStyle: {
          width: 12,
        },
      },
      axisTick: {
        distance: -16,
        splitNumber: 1,
        lineStyle: {
          width: 1,
          color: '#999',
        },
      },
      splitLine: {
        show: false,
      },
      axisLabel: {
        distance: -35,
        color: '#959A9F',
        fontSize: 10,
      },
      title: {
        show: false,
      },
      detail: {
        backgroundColor: 'transparent',
        width: 30,
        lineHeight: 24,
        height: 24,
        borderRadius: 8,
        offsetCenter: [0, '0'],
        valueAnimation: true,
        formatter: function (value) {
          return '{value|' + value.toFixed(2) + '}\n{unit|平均}'
        },
        rich: {
          align: 'center',
          value: {
            fontSize: 18,
            fontWeight: 'bold',
            color: '#005BFF',
          },
          unit: {
            fontSize: 16,
            fontFamily: 'AlibabaPuHuiTi-Bold',
            fontWeight: 'bold',
            color: '#0A0A0A',
            padding: [0, 0, 0, 0],
          },
        },
      },
      data: [
        {
          value: 90,
        },
      ],
    },
  ],
}
let myChart = null
onMounted(() => {
  // 组件能被调用必须是组件的节点已经被渲染到页面上

  setTimeout(async () => {
    console.log(echarts, chartRef.value)
    if (!chartRef.value) return
    myChart = await chartRef.value.init(echarts)
    option.series[0].data[0].value = props.value
    myChart.setOption(option)
  }, 300)
})

watch(
  () => props.value,
  (newVal) => {
    option.series[0].data[0].value = newVal
    myChart.setOption(option)
  },
)
</script>

<style scoped>
.index-chart-container {
  /* position: relative; */
  box-sizing: border-box;
  display: block;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 200rpx;
  background-color: accent-amber;
}
</style>
