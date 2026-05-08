<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-16 11:17:47
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-19 16:32:04
 * @FilePath: \stec-yxjpt-app\src\App.vue
 * @Description: 
 * 
-->
<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { updateVersion } from '@/utils/update'

onLaunch(() => {
  console.log('App Launch')
  console.log(import.meta.env)

  // 生产环境才执行版本更新
  if (
    import.meta.env.MODE === 'production' &&
    import.meta.env.VITE_USER_NODE_ENV === 'production'
  ) {
    updateVersion()
  }
  plus.screen.lockOrientation('portrait-primary')
})
onShow(() => {
  console.log('App Show')
})
onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
/* stylelint-disable selector-type-no-unknown */
button::after {
  border: none;
}

swiper,
scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

// 单行省略，优先使用 unocss: text-ellipsis
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 两行省略
.ellipsis-2 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

// 三行省略
.ellipsis-3 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
</style>
