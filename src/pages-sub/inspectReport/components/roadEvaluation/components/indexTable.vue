<template>
  <view class="index-table-container">
    <wd-table
      :data="list"
      :height="200"
      :index="{ align: 'center', width: 50 }"
      :stripe="true"
      :border="false"
    >
      <wd-table-col prop="roadName" label="道路名称" align="center"></wd-table-col>
      <wd-table-col prop="structureResourceName" label="路格名称" align="center"></wd-table-col>
      <wd-table-col
        prop="pqi"
        label="PQI值"
        align="center"
        v-if="selectedIndex === 'pqi'"
      ></wd-table-col>
      <wd-table-col
        prop="pci"
        label="PCI值"
        align="center"
        v-if="selectedIndex === 'pci'"
      ></wd-table-col>
      <wd-table-col
        prop="rqi"
        label="RQI值"
        align="center"
        v-if="selectedIndex === 'rqi'"
      ></wd-table-col>
    </wd-table>
  </view>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    list: any[]
    selectedIndex: string
  }>(),
  {
    list: () => [],
    selectedIndex: 'pqi',
  },
)
</script>

<style lang="scss">
.index-table-container {
  width: 100%;
  // --wot-table-stripe-bg: transparent;
  :deep(.wd-table__content) {
    width: 100% !important;
    height: 48rpx !important;
  }
  :deep(.wd-table__cell) {
    height: 48rpx !important;
    min-height: 48rpx;

    background: #ffffff;

    &:nth-child(3) {
      flex: 1;
    }
  }
  :deep(.wd-table__header) {
    height: 48rpx;
    font-size: 26rpx;
    font-weight: bold;
    color: #1c1c1c;
    background: #f3f7ff;
  }
  :deep(.wd-table-col) {
    .wd-table__value {
      font-size: 24rpx;
      color: #656565 !important;
    }
    &:nth-child(1) {
      .wd-table__cell {
        &:nth-child(1) {
          color: #e9b417;
          background: linear-gradient(270deg, #ffffff 0%, #faf6ec 100%);
        }
        &:nth-child(2) {
          color: #e16661;
          background: linear-gradient(270deg, #ffffff 0%, #f9f1f0 100%);
        }
        &:nth-child(3) {
          color: #3580c8;
          background: linear-gradient(270deg, #ffffff 0%, #f2f5fa 100%);
        }
      }
    }
    &:nth-child(3) {
      flex: 1;
    }
  }
}
</style>
