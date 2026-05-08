<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-09 09:50:09
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-05-24 19:26:51
 * @FilePath: \stec-yxjpt-app\src\pages\plan\addDisease.vue
 * @Description:
 *
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '新增病害',
  },
}
</route>
<template>
  <view>
    <wd-form ref="form" :model="postForm" :rules="rules">
      <my-picker
        label="专业类型"
        v-model="postForm.professionType"
        distCode="ysbh_zyfl"
        prop="professionType"
        @confirm="selectProfessionType"
      ></my-picker>
      <my-tree-picker
        :disabled="!postForm.professionType"
        disabled-placeholder="请先选择专业类型"
        prop="assetTypeId"
        title="资产类型"
        required
        :list="assetList"
        v-model="postForm.assetTypeId"
        :name="postForm.assetType"
        @confirm="selectAsset"
      ></my-tree-picker>
      <my-tree-picker
        :disabled="!postForm.assetTypeId"
        disabled-placeholder="请先选择资产类型"
        prop="diseaseTypeId"
        title="病害类型"
        required
        :list="diseaseTypeList"
        v-model="postForm.diseaseTypeId"
        :name="postForm.diseaseType"
        @confirm="selectDisease"
      ></my-tree-picker>
      <my-picker
        label="所属道路"
        v-model="postForm.roadId"
        :columns="roadList"
        prop="roadId"
        valueKey="id"
        @confirm="getInspectionPlanStructure"
      ></my-picker>
      <my-picker
        label="所属路格"
        v-model="postForm.structureId"
        :columns="inspectionPlanStructureList"
        prop="structureId"
        valueKey="id"
        :associatedData="postForm.roadId"
        @confirm="selectStructure"
      ></my-picker>
      <my-picker
        label="所在车道"
        v-model="postForm.lane"
        distCode="ysbh_szcd"
        prop="lane"
      ></my-picker>
      <wd-cell
        prop="count"
        title="病害数量"
        required
        title-width="100px"
        custom-value-class="cell-left"
      >
        <view class="flex">
          <wd-input-number :min="1" v-model="postForm.count" />
        </view>
      </wd-cell>
      <wd-cell title="病害照片" title-width="100px" prop="fileList">
        <upload-files
          class="upload-files"
          v-model:doc-id-list="postForm.diseaseImgList"
        ></upload-files>
      </wd-cell>
      <view v-for="item in postForm.diseaseParams" :key="item.name">
        <wd-cell
          prop="threshold"
          :title="item.name"
          title-width="100px"
          custom-value-class="cell-left"
          required
        >
          <view class="flex">
            <wd-input-number :min="0" :precision="2" :step="0.1" v-model="item.value" />
            <view class="inline-txt" style="margin-left: 0">{{ item.unit }}</view>
          </view>
        </wd-cell>
      </view>
      <wd-cell required title="GPS坐标" title-width="100px" custom-value-class="cell-left">
        <view class="float-left">
          <view v-if="postForm.oriCoordinate.length">{{ postForm.oriCoordinate }}</view>
          <wd-button v-else @click="getGps" :round="false">点击获取gps</wd-button>
        </view>
      </wd-cell>
      <wd-textarea
        label="备注"
        label-width="100px"
        type="textarea"
        v-model="postForm.remark"
        :maxlength="300"
        show-word-limit
        placeholder="请输入备注"
        clearable
        prop="remark"
      />
      <view class="footer">
        <wd-button type="primary" size="large" @click="handleSubmit" block>确认</wd-button>
      </view>
    </wd-form>
  </view>
</template>

<script lang="ts" setup>
import { treeListUtil, getAuthorize, getNameByCode } from '@/utils'
import {
  inspectionPlanDiseaseApi,
  assetcApi,
  diseaseTypeApi,
  inspectionPlanApi,
  diseaseTypeParamApi,
} from '@/api'
import UploadFiles from '@/components/upload-files/upload-files.vue'
import MyPicker from '@/components/my-picker/my-picker.vue'
import MyTreePicker from '@/components/my-tree-picker/my-tree-picker.vue'

const form = ref()

const inspectionPlanId = ref(null)

const postForm = ref({
  professionType: '',
  assetTypeId: '', // 资产类型id
  assetType: '',
  diseaseTypeId: '', // 病害类型id（子类型）
  diseaseType: '',
  roadId: '', // 道路id(二级)
  roadName: '',
  facilityId: '', // 设施id
  facilityName: '',
  structureId: '', // 设施路格id
  structureName: '',
  lane: '',
  count: '', // 病害数量
  diseaseImgList: [],
  imgIds: '',
  diseaseParams: [],
  oriCoordinate: '',
  remark: '',
  structureType: '',
  diseaseTypeParentId: null,
  projectId: null,
})

const rules = {
  professionType: [
    {
      required: true,
      message: '请选择专业类型',
      validator: (value) => {
        if (value) {
          return Promise.resolve()
        } else {
          return Promise.reject(value)
        }
      },
    },
  ],
  assetTypeId: [
    {
      required: true,
      message: '请选择资产类型',
      validator: (value) => {
        if (value) {
          return Promise.resolve()
        } else {
          return Promise.reject(value)
        }
      },
    },
  ],
  diseaseTypeId: [
    {
      required: true,
      message: '请选择病害类型',
      validator: (value) => {
        if (value) {
          return Promise.resolve()
        } else {
          return Promise.reject(value)
        }
      },
    },
  ],
  roadId: [
    {
      required: true,
      message: '请选择所属道路',
      validator: (value) => {
        if (value) {
          return Promise.resolve()
        } else {
          return Promise.reject(value)
        }
      },
    },
  ],
  structureId: [
    {
      required: true,
      message: '请选择所属路格',
      validator: (value) => {
        if (value) {
          return Promise.resolve()
        } else {
          return Promise.reject(value)
        }
      },
    },
  ],
  lane: [
    {
      required: true,
      message: '请选择所在车道',
      validator: (value) => {
        if (value) {
          return Promise.resolve()
        } else {
          return Promise.reject(value)
        }
      },
    },
  ],
}
const assetList = ref([])
const diseaseTypeList = ref([])
const roadList = ref([])
const inspectionPlanStructureList = ref([])
const getAssetList = async (professionType) => {
  const res = await assetcApi.diyList({
    params: { projectId: postForm.value.projectId, professionType, markCommonlyUsed: true },
  })
  assetList.value = treeListUtil(res.result.list)
}

const getDiseaseTypeList = async (assetTypeId) => {
  const res = await diseaseTypeApi.list({
    assetTypeId,
    professionType: postForm.value.professionType,
  })
  diseaseTypeList.value = treeListUtil(res.result)
}

const getDiseaseTypeParamList = async () => {
  const res = await diseaseTypeParamApi.list({
    params: {
      diseaseTypeId: postForm.value.diseaseTypeId,
    },
  })
  if (res.result.list.length) {
    res.result.list.forEach((data) => {
      data.value = 0
      data.unit = getNameByCode(data.unit, 'base_unit')
    })
  }
  postForm.value.diseaseParams = res.result.list
}

const selectProfessionType = (data) => {
  inspectionPlanStructureList.value = []
  // postForm.value.structureId = ''
  // postForm.value.structureName = ''
  postForm.value.facilityId = ''
  postForm.value.facilityName = ''
  roadList.value = []
  postForm.value.roadId = ''
  postForm.value.roadName = ''
  assetList.value = []
  postForm.value.assetTypeId = null
  postForm.value.assetType = ''
  postForm.value.diseaseTypeId = null
  postForm.value.diseaseType = ''
  diseaseTypeList.value = []
  postForm.value.diseaseParams = []
  if (data.value) {
    getRoadList(data.value)
    getAssetList(data.value)
  }
}
const selectStructure = (data) => {
  postForm.value.structureId = data.selectedItems.id
  postForm.value.structureName = data.selectedItems.name
  postForm.value.facilityId = data.selectedItems.structureLevel1Id
  postForm.value.facilityName = data.selectedItems.structureLevel1Name
  // postForm.value.roadId = data.selectedItems.structureLevel2Id
  // postForm.value.roadName = data.selectedItems.structureLevel2Name
  postForm.value.structureType = data.selectedItems.structureLevel1type
  // postForm.value.projectId = data.selectedItems.projectId
}
const selectAsset = (data) => {
  postForm.value.diseaseTypeId = null
  postForm.value.diseaseType = ''
  diseaseTypeList.value = []
  if (data.length) {
    postForm.value.assetTypeId = data[0].id
    postForm.value.assetType = data[0].name
    getDiseaseTypeList(postForm.value.assetTypeId)
  } else {
    postForm.value.assetTypeId = null
    postForm.value.assetType = ''
  }
}

const selectDisease = (data) => {
  if (data.length) {
    postForm.value.diseaseTypeId = data[0].id
    postForm.value.diseaseType = data[0].name
    postForm.value.diseaseTypeParentId = data[0].parentId
    getDiseaseTypeParamList()
  } else {
    postForm.value.diseaseTypeId = null
    postForm.value.diseaseType = ''
    postForm.value.diseaseTypeParentId = null
  }
}

const getRoadList = async (professionType) => {
  roadList.value = []
  const res = await inspectionPlanApi.getInspectionPlanStructure({
    professionType,
    inspectionPlanId: inspectionPlanId.value,
    treeLevel: 2,
  })
  roadList.value = res.result
}

const getInspectionPlanStructure = async (data) => {
  inspectionPlanStructureList.value = []
  postForm.value.roadName = data.selectedItems.name
  const res = await inspectionPlanApi.getInspectionPlanStructure({
    professionType: postForm.value.professionType,
    inspectionPlanId: inspectionPlanId.value,
    structureId: data.value,
    treeLevel: 4,
  })
  inspectionPlanStructureList.value = res.result
  // if (inspectionPlanStructureList.value.length) {
  //   inspectionPlanStructureList.value.forEach((data) => {
  //     data.id = data.structureLevelLeafId
  //     data.name = data.structureLevelLeafName
  //   })
  // }
}

const getGps = () => {
  console.log('获取gps')
  getAuthorize().then(() => {
    uni.getLocation({
      type: 'wgs84',
      success: (res) => {
        console.log(res)
        // postForm.value.oriCoordinate = [res.longitude, res.latitude]
        postForm.value.oriCoordinate = JSON.stringify([res.longitude, res.latitude])
      },
      fail: (res) => {
        console.log(res)
      },
    })
  })
  // postForm.value.oriCoordinate = [104.018712, 30.671565]
}

const handleSubmit = () => {
  console.log(postForm.value)
  if (postForm.value.diseaseParams.some((_) => _.value === 0)) {
    uni.showToast({
      title: '病害参数不能为空！',
      icon: 'none',
    })
    return
  }
  if (postForm.value.oriCoordinate === '') {
    uni.showToast({
      title: '请获取GPS坐标！',
      icon: 'none',
    })
    return
  }
  if (postForm.value.diseaseImgList.length) {
    postForm.value.imgIds = postForm.value.diseaseImgList.join(',')
  }
  const submitForm = {
    inspectionPlanId: inspectionPlanId.value,
    inspectionPlanDiseaseList: [postForm.value],
  }
  console.log(submitForm)

  form.value.validate().then(({ valid, errors }) => {
    if (valid) {
      inspectionPlanDiseaseApi.save(submitForm).then((res) => {
        if (res.success) {
          uni.navigateBack()
          // uni.navigateTo({
          //   url: './workDetail?id=' + inspectionPlanId.value,
          // })
        }
      })
    }
  })
}

onShow(() => {
  if (uni.getStorageSync('planId')) {
    const id = uni.getStorageSync('planId').id
    inspectionPlanId.value = id
  }
})
onLoad((option) => {
  postForm.value.projectId = option.projectId
})
</script>

<style lang="scss" scoped></style>
