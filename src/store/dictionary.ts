/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-04 14:29:21
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-01-07 14:34:03
 * @FilePath: \stec-yxjpt-app\store\dictionary.ts
 * @Description:
 *
 */
import { ref } from 'vue'

import { commonApi } from '@/api'
import { defineStore } from 'pinia'
export const useDictionary = defineStore(
  'dictionary',
  () => {
    // #region 字典
    const dictMap = ref({})
    function setDictMap() {
      // 获取字典
      return new Promise(async (resolve, reject) => {
        await commonApi.getDictMap({}).then((res: any) => {
          if (res.success) {
            dictMap.value = res.result
            resolve(res.result)
          }
        })
      })
    }
    const getDict = (code) => {
      return dictMap.value[code] ?? []
    }
    // #endregion 字典

    // #region 文件前缀
    const fileUrl = ref(null)
    async function setFileUrl() {
      // fileUrl.value = 'http://116.236.170.92:11000/stec-platform-doc/'
      fileUrl.value = 'https://cruise.suog.cn:11000/stec-platform-doc/'
      // await commonApi.getServerUrl().then((res: any) => {
      //   if (res.success) {
      //     fileUrl.value = res.result
      //   }
      // })
    }
    // #endregion 文件前缀

    return {
      dictMap,
      getDict,
      fileUrl,
      setDictMap,
      setFileUrl,
    }
  },
  {
    persist: true,
  },
)
