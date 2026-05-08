<route lang="json5" type="home">
{
  style: {
    navigationBarTitleText: '首页',
    'app-plus': {
      titleNView: false,
    },
  },
}
</route>
<template>
  <view class="content home-page">
    <wd-button block @click="handleLogin" v-if="!userStore.isLogined">点击登录</wd-button>
    <view v-else>欢迎:{{ userStore.userInfo?.user?.name }}</view>
    <view class="flex flex-wrap justify-between">
      <view class="block-item" @click="handleClick('巡检管理')">
        <view class="icon"></view>
        <view class="title">巡检管理</view>
        <view class="arrow"></view>
      </view>
      <!-- <view class="block-item"></view> -->
    </view>

    <view class="flex flex-wrap justify-between">
      <view class="block-item" @click="handleClick('巡检智报')">
        <view class="icon"></view>
        <view class="title">巡检智报</view>
        <view class="arrow"></view>
      </view>
      <!-- <view class="block-item"></view> -->
    </view>

    <view class="yxjlogo absolute bottom-1 left-0 w-1/1 flex justify-center items-center">
      <image
        src="https://om.suog.cn:10003/static-file/applet_app/static/zcyxLogo.png"
        style="width: 600rpx; height: 150rpx"
      />
    </view>
  </view>
</template>

<script lang="ts" setup>
import { wxMsgPushApi, wxLoginApi } from '@/api'
import { useUserStore, useDictionary } from '@/store'
const userStore = useUserStore()
const dictStore = useDictionary()

console.log('userInfo', userStore.userInfo)
const handleLogin = () => {
  uni.showLoading({
    title: '正在自动登录...',
    mask: true,
  })
  uni.login({
    provider: 'weixin',
    success: function (loginRes) {
      console.log(loginRes)
      const code = loginRes.code
      wxMsgPushApi
        .getAppletUserInfo({ code })
        .then((response) => {
          const { openid, unionid } = response
          console.log('获取openid', openid, unionid)

          wxLoginApi
            .weChatAppletsLogin({ openId: openid, unionId: unionid })
            .then((res) => {
              const data = res
              if (data.success) {
                const token = data.result.token

                // 登录成功 存储token
                userStore.setToken(token)
                userStore.setUserInfo()
                // 获取字典等
                dictStore.setFileUrl()
                dictStore.setDictMap()

                uni.reLaunch({
                  url: '../home/index',
                })
              } else {
                uni.navigateTo({
                  url: '/pages/login/index?type=0',
                })
              }
            })
            .catch((e) => {
              uni.navigateTo({
                url: '/pages/login/index?type=0',
              })
            })
        })
        .catch((e) => {
          console.log(e)

          uni.navigateTo({
            url: '/pages/login/index?type=0',
          })
        })
        .finally(() => {
          uni.hideLoading()
        })
    },
    fail: function () {
      uni.hideLoading()
      uni.navigateTo({
        url: '/pages/login/index?type=0',
      })
    },
  })
}

const handleClick = (type) => {
  if (userStore.isLogined) {
    const pathMap = {
      巡检管理: '/pages/plan/index',
      巡检智报: '/pages-sub/inspectReport/index',
    }
    // uni.switchTab({
    //   url: '/pages/plan/index',
    // })

    uni.navigateTo({
      url: pathMap[type],
    })
  } else {
    uni.showToast({
      icon: 'none',
      title: '请先登录',
    })
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  box-sizing: border-box;
  width: 100%;
  height: 100vh;
  padding: 20rpx;
  background: url('https://cruise.suog.cn:11000/miniprogram/homePage/bg.png') center
    center no-repeat;
  background-size: 100% 100%;

  .block-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 38%;
    height: 192rpx;
    padding: 0 40rpx;
    background: url('https://cruise.suog.cn:11000/miniprogram/homePage/blockBg1.png');
    background-size: cover;
    .icon {
      width: 60rpx;
      height: 72rpx;
      background: url('https://cruise.suog.cn:11000/miniprogram/homePage/blockIcon1.png');
      background-size: cover;
    }
    .title {
      font-size: 36rpx;
      color: #ffffff;
    }
    .arrow {
      width: 36rpx;
      height: 8rpx;
      background: url('https://cruise.suog.cn:11000/miniprogram/homePage/arrow.png');
      background-size: cover;
    }
  }
}
</style>
