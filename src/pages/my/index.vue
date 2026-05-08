<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-07-01 14:49:37
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-06-03 16:30:49
 * @FilePath: \stec-yxjpt-miniprogram\src\pages\my\index.vue
 * @Description:
 *
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '我的',
    'app-plus': {
      titleNView: false,
    },
  },
}
</route>
<template>
  <view class="my-page">
    <view class="logo" @click="goLogin">
      <text class="user">我的</text>
      <view class="logo-user">
        <!-- <image class="logo-img" src="/static/img/user/logo.png" v-if="!isLogined"></image>
        <avatar
          v-else
          selWidth="400rpx"
          selHeight="400rpx"
          @upload="myUpload"
          :avatarSrc="avatarUrl"
          avatarStyle="border-radius: 100%;"
        ></avatar> -->
        <view class="logo-title">
          <text class="uer-name">
            {{ userStore.isLogined ? userInfo?.user?.name : '您未登录' }}
          </text>
          <text class="mobile" v-if="userStore.isLogined">{{ userInfo?.user?.mobile }}</text>
          <text class="company" v-if="userStore.isLogined">{{ userInfo?.org?.name }}</text>
        </view>
      </view>
    </view>
    <!-- <view class="center-list" @click="changePassword">
      <view class="center-list-item">
        <text class="list-text">修改密码</text>
        <wd-icon name="list" size="22px"></wd-icon>
      </view>
    </view> -->
    <view class="center-list">
      <view class="center-list-item">
        <text class="list-text">当前版本</text>
        <text class="version">V{{ version }}.{{ versionCode }}</text>
      </view>
    </view>
    <view>
      <button class="logoutBtn" type="primary" v-if="userStore.isLogined" @click="logout">
        退出登录
      </button>

      <button class="unbindBtn" type="warning" v-if="userStore.isLogined" @click="unbind">
        解除绑定
      </button>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/store'
import { authApi, wxMsgPushApi } from '@/api'
import { useMessage } from 'wot-design-uni'

import versionCode from '@/version'
const message = useMessage()
const userStore = useUserStore()
const userInfo = userStore.userInfo

const version = ref('')
const goLogin = () => {
  if (!userStore.isLogined) {
    uni.reLaunch({
      url: '../login/index',
    })
  }
}
const logout = () => {
  authApi.logout({}).then((res) => {
    if (res.success) {
      userStore.reset()
      uni.showToast({
        title: '登出成功！',
      })
      uni.reLaunch({
        url: '../login/index?type=0',
      })
      // uni.navigateTo({
      //             url: '/pages/login/index?type=0',
      //           })
    }
  })
}

const unbind = () => {
  console.log('解除绑定')
  message
    .confirm({
      msg: '确定要解除绑定吗？',
      title: '警告',
    })
    .then(() => {
      wxMsgPushApi.appletUserDelete({}).then((res) => {
        if (res.success) {
          userStore.reset()
          uni.showToast({
            title: '登出成功！',
          })
          uni.reLaunch({
            url: '../login/index?type=0',
          })
        }
      })
    })
    .catch(() => {
      console.log('点击了取消按钮')
    })
}

const changePassword = () => {
  uni.navigateTo({
    url: '/pages/my/changePassword',
  })
}

const getAppInfo = () => {
  plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
    version.value = wgtinfo.version
  })
}

onLoad(() => {
  getAppInfo()
})
</script>
<style lang="scss">
.logo {
  position: relative;
  box-sizing: border-box;
  width: 750rpx;
  // height: 240rpx;
  height: 350rpx;
  padding: 20rpx;
  background-image: url('https://cruise.suog.cn:11000/miniprogram/user/background.png');
  // background-color: rgb(15, 174, 255);
  // background:url("../../static/img/user/background.png");
  background-size: contain;
  border-top: 1px solid #0faeff;
  // flex-direction: column;
  // align-items: center;
}

.logo .user {
  display: flex;
  justify-content: center;
  padding: 20rpx 0;
  color: #ffffff;
  letter-spacing: 8rpx;
}

.logo .logo-user {
  position: absolute;
  top: 180rpx;
  left: 50rpx;
}

.logo-img {
  width: 150rpx;
  height: 150rpx;
  border-radius: 150rpx;
}

.logo-title {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  height: 150rpx;
  // flex: 1;
  // align-items: center;
  // justify-content: space-between;
  // flex-direction: row;
  margin-left: 20rpx;
}

.logo-title .mobile {
  font-size: 30rpx;
  color: #ffffff;
}

.logo-title .company {
  font-size: 30rpx;
  color: #ffffff;
}

.uer-name {
  height: 60rpx;
  font-size: 30rpx;
  line-height: 60rpx;
  color: #ffffff;
}

.go-login.navigat-arrow {
  font-size: 38rpx;
  color: #ffffff;
}

.login-title {
  flex-direction: column;
  align-items: self-start;
  justify-content: center;
  height: 150rpx;
  margin-left: 20rpx;
}

.center-list {
  flex-direction: column;
  width: 750rpx;
  margin-top: 20rpx;
  background-color: #ffffff;
}

.center-list-item {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 750rpx;
  height: 90rpx;
  padding: 0rpx 20rpx;
}

.border-bottom {
  border-color: #c8c7cc;
  border-bottom-style: solid;
  border-bottom-width: 1rpx;
}

.list-icon {
  margin-right: 20rpx;
  font-size: 60rpx;
  line-height: 94rpx;
  color: #4cd964;
  text-align: center;
}

.list-text {
  flex: 1;
  height: 90rpx;
  font-size: 34rpx;
  line-height: 90rpx;
  color: #555;
  text-align: left;
}

.navigat-arrow {
  width: 40rpx;
  height: 90rpx;
  font-family: texticons;
  font-size: 34rpx;
  line-height: 90rpx;
  color: #555;
  text-align: right;
}

.logoutBtn {
  width: 300rpx;
  margin-top: 350rpx;
}

.unbindBtn {
  width: 300rpx;
  margin-top: 20rpx;
}

.iconfont {
  margin-right: 15rpx;
  line-height: 90rpx;
}

.version {
  font-size: 30rpx;
  line-height: 90rpx;
}
</style>
