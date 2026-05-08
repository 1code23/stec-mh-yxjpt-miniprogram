/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-01 14:49:37
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-07-04 14:35:56
 * @FilePath: \stec-yxjpt-app\store\index.ts
 * @Description:
 *
 */
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate' // 数据持久化

const store = createPinia()
store.use(
  createPersistedState({
    storage: {
      getItem: uni.getStorageSync,
      setItem: uni.setStorageSync,
    },
  }),
)

export default store

// 模块统一导出
export * from './user'
export * from './count'
export * from './dictionary'
