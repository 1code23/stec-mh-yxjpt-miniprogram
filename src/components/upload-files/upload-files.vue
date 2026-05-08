<template>
  <view>
    <uni-file-picker
      v-model="imgList"
      :file-mediatype="fileMediaType"
      :limit="limit"
      :title="title ? title : limit < 10 ? '最多选择' + limit + '张图片' : ''"
      ref="files"
      @select="selectImage"
      @delete="deleteImage"
      :readonly="readOnly"
    ></uni-file-picker>
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { getPictureList } from '@/utils'

const imgList = ref([])

const props = defineProps({
  limit: {
    type: Number,
    default: 100,
  },
  fileMediaType: {
    type: String,
    default: 'image', // 'image' 只能传图片， 'all' 可以传任意类型
  },
  title: {
    type: String,
    default: '',
  },
  docIdList: {
    type: Array,
    default: () => {
      return []
    },
  },
  readOnly: {
    type: Boolean,
    default: false,
  },
  // 上传照片接口
  apiUrl: {
    type: String,
    default: 'rest/doc/uploadDoc',
  },
})

watch(
  () => props.docIdList,
  async (val) => {
    console.log(val)
    const list = []
    if (val.length && val.length !== imgList.value.length) {
      await getPictureList(list, val)
      imgList.value = list
    }
  },
  {
    deep: true,
    immediate: true,
  },
)

const emit = defineEmits(['update:docIdList'])

const selectImage = (res) => {
  const baseURL = import.meta.env.VITE_SERVER_BASEURL
  res.tempFilePaths.forEach((data) => {
    uni.uploadFile({
      url: `${baseURL}${props.apiUrl}`,
      filePath: data,
      name: 'attach',
      header: {
        'x-auth-token': useUserStore().token,
      },
      success: (response) => {
        res = JSON.parse(response.data)
        if (res.success && res.result.id) {
          const docIdList = props.docIdList.concat(res.result.id)
          imgList.value.push(data)
          emit('update:docIdList', docIdList)
        } else {
          failUpdate('files')
        }
      },
      fail: (response) => {
        failUpdate('files')
      },
    })
  })
}

const deleteImage = (e) => {
  const index = imgList.value.findIndex((_) => _ === e.tempFilePath || _.url === e.tempFilePath)
  const docIdList = props.docIdList.filter((_, num) => num !== index)
  imgList.value.splice(index, 1)
  emit('update:docIdList', docIdList)
}

const failUpdate = (val) => {
  uni.showToast({
    icon: 'none',
    title: '照片上传失败!',
  })
}
</script>

<style lang="scss" scoped>
//
</style>
