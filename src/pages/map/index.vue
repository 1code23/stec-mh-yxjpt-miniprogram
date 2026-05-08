<route lang="json5" type="home">
{
  style: {
    navigationBarTitleText: '地图',
    'app-plus': {
      titleNView: false,
    },
  },
}
</route>
<template>
  <view class="map">
    <map
      id="map_box"
      class="map-container"
      :latitude="latitude"
      :longitude="longitude"
      :show-location="true"
      :scale="scaleValue"
      :markers="allMarkers"
      :polyline="polyline"
      @markertap="markerTap"
      @labeltap="markerTap"
    ></map>
    <view class="tab-container">
      <wd-tabs v-model="tabName" @change="tabChange">
        <block v-for="(item, ind) in ['病害', '巡检', '评价']" :key="ind">
          <wd-tab :title="item" :name="item"></wd-tab>
        </block>
      </wd-tabs>
    </view>
    <view class="select-container">
      <defectSelect v-if="tabName == '病害'" @update-list="setMarkersAndCluster"></defectSelect>
      <inspectionSelect
        v-if="tabName == '巡检'"
        @update-list="setPolyline"
        @updateEquipmentList="setEquipmentPoint"
      ></inspectionSelect>
      <evaluationSelect v-if="tabName == '评价'" @update-list="setPolyline"></evaluationSelect>
    </view>
  </view>
</template>

<script setup lang="ts">
import { overviewApi } from '@/api/index'
import defectSelect from './components/defectSelect.vue'
import inspectionSelect from './components/inspectionSelect.vue'
import evaluationSelect from './components/evaluationSelect.vue'
import carPoint from '../../static/img/map/carPoint.png'
import personPoint from '../../static/img/map/personPoint.png'
import greenPoint from '../../static/img/map/greenPoint.png'
import dayjs from 'dayjs'
// 获取当前日期
const now = dayjs()

const scaleValue = ref(14)
const tabName = ref('病害')
const longitude = ref(104.07243) // 默认值，如果获取位置失败则使用
const latitude = ref(30.6635) // 默认值，如果获取位置失败则使用
const allMarkers = ref([])
const mapContext = ref(null)
const polyline = ref([])

const planDetail: any = ref({}) // 计划详情
const selectMarkerId = ref('') // 选中的点的id
const handleChange1 = () => {}
// 获取当前位置
const getCurrentLocation = () => {
  uni.getLocation({
    type: 'gcj02', // 返回可以用于uni.openLocation的经纬度
    success: (res) => {
      longitude.value = res.longitude
      latitude.value = res.latitude
    },
    fail: (err) => {
      console.error('获取位置失败', err)
      uni.showToast({
        icon: 'none',
        title: '获取位置失败，使用默认位置',
      })
    },
  })
}
const markerTap = (e) => {
  const markerId = e.markerId
  const findItem = allMarkers.value.find((item) => item.id === markerId)
  if (findItem && findItem.equipmentItem) {
    console.log('findItem', findItem)
    if (selectMarkerId.value === markerId) {
      selectMarkerId.value = ''
      getHistoryLocation(findItem, false)
    } else {
      selectMarkerId.value = markerId
      // 获取设备轨迹
      getHistoryLocation(findItem)
    }
  }
}
onMounted(() => {
  // 获取当前位置
  getCurrentLocation()
})
onReady(() => {
  // 创建地图上下文
  mapContext.value = uni.createMapContext('map_box')
  console.log('mapContext.valueonre', mapContext.value)
})
const tabChange = () => {
  mapContext.value.removeMarkers(allMarkers.value)
  allMarkers.value = []
  mapContext.value.removeMarkers(polyline.value)
  polyline.value = []
}
// 点聚合
const setMarkersAndCluster = (defectList: any) => {
  mapContext.value.removeMarkers(allMarkers.value)
  allMarkers.value = []
  if (defectList.length === 0) return
  const centerMap = defectList.find((i) => i.coordinate)
  console.log('centermap0-----', centerMap)
  longitude.value = JSON.parse(centerMap.coordinate)[0]
  latitude.value = JSON.parse(centerMap.coordinate)[1]
  allMarkers.value = defectList.map((item) => {
    if (item.coordinate) {
      return {
        id: item.id, // 为每个标记点分配一个唯一的 id
        longitude: JSON.parse(item.coordinate)[0], // 标记点的经度
        latitude: JSON.parse(item.coordinate)[1], // 标记点的纬度
        ...item,
        width: 34,
        height: 42,
        iconPath: 'https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/marker_blue.png',
        joinCluster: true, // 这个属性很重要，必须要，否则将无法开启点聚合功能
      }
    }
  })
  console.log('mapContext.value', mapContext.value)
  console.log('allMarkers', allMarkers.value)
  // 2.初始化点聚合的配置，未调用时采用默认配置
  mapContext.value.initMarkerCluster({
    enableDefaultStyle: true, // 是否启用默认的聚合样式(是否用自定义图标)
    zoomOnClick: true,
    gridSize: 60,
    complete(res) {
      console.log('initMarkerCluster', res)
    },
  })
  // 3.发生聚合时，给聚合点设置marker标签
  mapContext.value.on('markerClusterCreate', (res) => {
    console.log('markerClusterCreate', res)
    const clusters = res.clusters // 新产生的聚合簇
    const zhou = clusters.map((item) => {
      const {
        center, // 聚合点的经纬度数组
        clusterId, // 聚合簇id
        markerIds, // 已经聚合了的标记点id数组
      } = item
      return {
        id: clusterId, // 为聚合点分配一个唯一的 id
        ...center,
        width: 10,
        height: 10,
        clusterId, // 必须有
        // iconPath: 'https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/marker_blue.png',
        joinCluster: true,
        label: {
          // 定制聚合点样式
          content: markerIds.length + '',
          fontSize: 16,
          width: 50,
          height: 50,
          color: '#ffffff',
          bgColor: '#ff0',
          borderRadius: 25,
          textAlign: 'center',
          anchorX: 0,
          anchorY: -20,
        },
      }
    })
    // 4. 添加聚合簇标签
    mapContext.value.addMarkers({
      markers: zhou,
      clear: false, // 是否先清空地图上所有的marker
    })
  })
}
// 撒线
const setPolyline = (list: any) => {
  mapContext.value.removeMarkers(polyline.value)
  polyline.value = []
  if (list.length === 0) return
  const centerMap = list.find((i) => i.coordinate)
  longitude.value = JSON.parse(centerMap.coordinate)[0][0][0]
  latitude.value = JSON.parse(centerMap.coordinate)[0][0][1]
  list.forEach((item) => {
    if (item.coordinate) {
      const coordinates = JSON.parse(item.coordinate)[0]
      const points = coordinates.map((coord) => ({
        longitude: coord[0],
        latitude: coord[1],
      }))
      const obj = {
        points,
        color: '#FF0000',
        width: 5,
        dottedLine: false,
        arrowLine: false,
      }
      if (item?.lineColor) {
        obj.color = item.lineColor
      }
      polyline.value.push(obj)
    }
  })
}

// #region 撒设相关
const setEquipmentPoint = (list, res) => {
  // 存在的所有设备撒点
  planDetail.value = res
  allMarkers.value = allMarkers.value.filter((item) => !item?.equipmentItem && !item?.historyItem) // 清除设备点 和 轨迹点

  list.map((item: any) => {
    addEquipmentPoint(item)
  })
}
// 设备单个撒点
const addEquipmentPoint = (item) => {
  if (!item.longitude || !item.latitude) return
  const point = {
    id: item.id, // 自动增加 id
    width: 38, // 宽
    height: 42, // 长
    latitude: item.latitude,
    longitude: item.longitude,
    equipmentItem: item,
    iconPath: item.icon === 'car' ? carPoint : personPoint, // 使用默认定位图标
    anchor: {
      x: 0.5,
      y: 1,
    },
  }
  allMarkers.value.push(point)
}
// 设备轨迹
const getHistoryLocation = (findItem, status = true) => {
  if (!status) {
    // 清除轨迹
    allMarkers.value = allMarkers.value.filter((item) => {
      return !item?.historyItem
    })
    return
  }
  const params: any = {
    startDate: planDetail.value?.realStartDate || now.format('YYYY-MM-DD 00:00:00'),
    endDate: planDetail.value?.realEndDate || now.format('YYYY-MM-DD 23:59:59'),
  }
  if (findItem.equipmentItem.carName) {
    params.carPlate = findItem.equipmentItem.carName
  } else if (findItem.equipmentItem.deviceCode) {
    // params.deviceResourceCode = findItem.equipmentItem.deviceCode
    params.deviceCode = findItem.equipmentItem.deviceCode
  }
  overviewApi.getHistoryLocation(params).then((res) => {
    if (res.success) {
      if (res.success && res.result) {
        res.result.map((item) => {
          if (item.latitude && item.longitude) {
            setLineEquipment(item, findItem)
          }
        })
      }
    }
  })
}
const setLineEquipment = (item: any, findItem: any) => {
  const point = {
    id: item.id, // 自动增加 id
    width: 13, // 宽
    height: 13, // 长
    latitude: item.latitude,
    longitude: item.longitude,
    historyItem: findItem,
    iconPath: greenPoint, // 使用默认定位图标
    anchor: {
      x: 0.5,
      y: 1,
    },
  }
  allMarkers.value.push(point)
}
// #endregion 撒设相关
</script>

<style lang="scss" scoped>
.map {
  position: relative;
  .map-container {
    position: absolute;
    z-index: 1;
    width: 100%;
    height: 100vh;
  }
  .tab-container {
    position: absolute;
    top: 2vh;
    left: 0vw;
    z-index: 999;
    display: flex;
    align-items: center;
    width: 100vw;
    height: 40px;
    background-color: #ffffff;
    .content {
      line-height: 120px;
      text-align: center;
    }
  }

  .select-container {
    position: absolute;
    top: 60px;
    left: 0vw;
    z-index: 999;
    width: 100vw;
    height: auto;
    background-color: #ffffff;
  }
  :deep(.wd-tabs__nav) {
    height: 40px;
    line-height: 40px;
    background-color: #ffffff;
  }
  :deep(.wd-tabs__nav-item) {
    font-size: 14px;
  }
  :deep(.wd-tabs__nav-item--active) {
    font-size: 16px;
  }
}
</style>
