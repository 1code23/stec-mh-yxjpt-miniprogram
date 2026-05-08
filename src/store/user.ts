/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-01 14:49:37
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-07-15 14:11:44
 * @FilePath: \stec-yxjpt-app-base\src\store\user.ts
 * @Description:
 *
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api'

const initState = { org: {}, privileges: [], roles: [], user: {} }

export const useUserStore = defineStore(
  'user',
  () => {
    const userInfo = ref<IUserInfo>({ ...initState })
    const token = ref(null)

    const setUserInfo = () => {
      authApi.getUserInfo({}).then((response) => {
        userInfo.value = response.result
      })
    }

    const reset = () => {
      userInfo.value = {}
      token.value = null
    }
    const isLogined = computed(() => !!userInfo.value?.user?.name)

    const setToken = (val) => {
      token.value = val
    }

    return {
      userInfo,
      setUserInfo,
      isLogined,
      reset,
      token,
      setToken,
    }
  },
  {
    persist: true, // 持久化储存
  },
)
