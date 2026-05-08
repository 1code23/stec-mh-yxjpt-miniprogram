<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '登录',
    'app-plus': {
      titleNView: false,
    },
  },
}
</route>
<template>
  <view class="login-container">
    <view class="loading-container">
      <view class="logo">
        <img src="https://om.suog.cn:10003/static-file/applet_app/static/logo.png" />
      </view>
      <view class="loading-icon" v-if="!checkUser">
        <img src="https://om.suog.cn:10003/static-file/applet_app/static/loading.gif" />
      </view>
    </view>
    <view class="login-box" v-if="checkUser">
      <view class="login-title">请输入账号密码</view>
      <input class="uni-input" placeholder="用户名" v-model="loginForm.userName" />
      <input class="uni-input" placeholder="密码" type="password" v-model="loginForm.password" />
      <view class="check-agree">
        <checkbox-group style="width: unset" @change="checkboxChange">
          <label style="padding-right: 0px">
            <checkbox :checked="agree" />
            已阅读并同意
          </label>
        </checkbox-group>
        <view style="color: #0990ff" @click="gotoUserAgreement">用户协议</view>
      </view>
      <button type="primary" @click="getUserInfo" class="btn-login">绑定账号</button>
    </view>
    <!--		<view class="msg-container">-->
    <!--			{{msg}}-->
    <!--		</view>-->
  </view>
</template>

<script lang="ts" setup>
import { login, wxLoginApi, wxMsgPushApi, getPub } from '@/api'
import { useUserStore, useDictionary } from '@/store'
import { encrypt } from '@/utils'

const userStore = useUserStore()
const dictStore = useDictionary()

const loginForm = reactive({
  // userName: 'tianwenyuan',
  // password: 'Cjxx2020_123',
  userName: '',
  password: '',
  openId: '',
  unionId: '',
  nickname: '',
  province: '',
  city: '',
  gender: '',
})

const checkUser = ref(true)

const agree = ref(false)
const checkboxChange = () => {
  agree.value = !agree.value
}
const gotoUserAgreement = () => {
  uni.navigateTo({
    url: '../userAgreement/index',
  })
}

const bindLogin = async () => {
  uni.showLoading({
    mask: true,
    title: '登录中',
  })
  const validUser = await login(loginForm.value)
  uni.hideLoading()
  if (validUser.success) {
    // 登录成功 存储token
    userStore.setToken(validUser.result)
    userStore.setUserInfo()
    // 获取字典等
    dictStore.setFileUrl()
    dictStore.setDictMap()

    uni.reLaunch({
      url: '../plan/index',
    })
  } else {
    uni.showToast({
      icon: 'none',
      title: validUser.message,
    })
  }
}

const isBind = ref(false) // 是否绑定
const getUserInfo = async () => {
  // 获取用户信息
  if (!agree.value) {
    uni.showToast({
      icon: 'none',
      title: '请阅读并同意用户协议！',
    })
    return
  }
  uni.showLoading({
    title: '正在绑定...',
    mask: true,
  })
  try {
    const k = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
    const pubRes: any = await getPub({ k })
    const publicKey = pubRes?.success && pubRes.result ? pubRes.result : ''

    const payload = { ...loginForm }
    if (payload.password && publicKey) {
      payload.password = encrypt(publicKey, payload.password)
    }
    await wxMsgPushApi
      .appletAndSysUserSave(payload, {
        'prv-k': k,
      })
      .then((response) => {
        uni.hideLoading()
        if (response.success) {
          isBind.value = true
          loginToSys()
        }
      })
      .catch(() => {
        uni.hideLoading()
      })
      .finally(() => {
        checkUser.value = true
      })
  } catch (e) {
    uni.hideLoading()
    checkUser.value = true
  }
}
const loginToSys = () => {
  // debugger
  uni.showLoading({
    title: isBind.value ? '正在绑定...' : '正在自动登录...',
    mask: true,
  })
  wxLoginApi
    .weChatAppletsLogin({ openId: loginForm.openId, unionId: loginForm.unionId })
    .then((res) => {
      const data = res
      if (data.success) {
        const token = data.result.token
        userStore.setToken(token)

        uni.showToast({
          title: isBind.value ? '绑定成功' : '登录成功',
          duration: 1500,
          icon: 'none',
          mask: true,
          success: () => {
            userStore.setUserInfo()
            // 获取字典等
            dictStore.setFileUrl()
            dictStore.setDictMap()
            uni.switchTab({
              url: '/pages/home/index',
            })
          },
        })
      } else {
        uni.showToast({
          title: data.message,
          duration: 1500,
          icon: 'none',
        })
      }
    })
    .finally(() => {
      uni.hideLoading()
      setTimeout(() => {
        this.checkUser = true
      }, 1000)
    })
}

let options = null
let loginType = '0'
onLoad((op) => {
  options = op
  if (op && op.type) {
    loginType = op.type
  }

  uni.showLoading({
    title: '正在自动登录...',
    mask: true,
  })
  uni.login({
    provider: 'weixin',
    success: function (loginRes) {
      const code = loginRes.code
      console.log(loginRes, code)
      wxMsgPushApi
        .getAppletUserInfo({
          code,
        })
        .then((response) => {
          console.log('获取openid', response)
          // debugger
          loginForm.openId = response.openid
          loginForm.unionId = response.unionid
          if (loginType == 0) {
            // 当type为0时，不需要自动登录
            uni.hideLoading()
            setTimeout(() => {
              checkUser.value = true
            }, 1000)
          } else {
            loginToSys()
          }
        })
        .catch(() => {
          uni.hideLoading()
          checkUser.value = true
        })
    },
    fail: function () {
      uni.hideLoading()
      checkUser.value = true
    },
  })
})
</script>

<style lang="scss">
.login-container {
  padding-top: 100rpx;

  .loading-container {
    width: 100%;
    height: 200rpx;

    .logo {
      box-sizing: border-box;
      width: 140rpx;
      height: 140rpx;
      padding: 20rpx;
      margin: 0 auto;
      line-height: 100rpx;
      text-align: center;
      border: 4rpx solid #479aff;
      border-radius: 50%;

      img {
        width: 90rpx;
        height: 90rpx;
      }
    }

    .loading-icon {
      width: 50rpx;
      height: 50rpx;
      margin: 0 auto;
      margin-top: 20rpx;

      img {
        width: 50rpx;
        height: 50rpx;
      }
    }
  }

  .login-box {
    .login-title {
      margin-bottom: 20rpx;
      font-size: 32rpx;
    }

    width: 600rpx;
    height: 400rpx;
    margin: 0 auto;

    .btn-login {
      margin-top: 30rpx;
    }

    .info {
      width: 600rpx;
      word-break: break-all;
      white-space: normal;
    }
  }

  .check-agree {
    display: flex;
    justify-content: center;
    padding: 0 40rpx;
    margin-top: 20rpx;
    font-size: 28rpx;
    color: #888888;
  }

  checkbox .wx-checkbox-input {
    width: 28rpx;
    height: 28rpx;
    border-radius: 50%;
  }
}
</style>
