// import { http, uniFileUpload } from '@/utils/http'
import versionCode from '../version'
// import Vue from 'vue'
export const versionInfo = {
  checkHotVersion: 'https://tech.suitbim.com/stec-platform-doc/app/checkHotVersion/',
  key_android: 'bfb5f08a-68aa-4831-89f4-66b4562d4725',
  key_ios: 'bfb5f08a-68aa-4831-89f4-66b4562d4725',
}
const docUrl = 'https://tech.suitbim.com/stec-platform-doc/'
export function updateVersion() {
  const updated = uni.getStorageSync('updated') // 尝试读取storage
  if (updated.completed === true) {
    // 如果上次刚更新过
    // 删除安装包及安装记录
    console.log('安装记录被删除，更新成功')
    closeSplashscreen()
    uni.removeSavedFile({
      filePath: updated.packgePath,
      success: (res) => {
        uni.removeStorageSync('updated')
      },
    })
  } else if (updated.completed === false) {
    uni.removeStorageSync('updated')
    closeSplashscreen()
    plus.runtime.install(updated.packgePath, {
      force: true,
    })
    uni.setStorage({
      key: 'updated',
      data: {
        completed: true,
        packgePath: updated.packgePath,
      },
      success: (res) => {
        console.log('成功安装上次的更新，应用需要重启才能继续完成')
      },
    })
    uni.showModal({
      title: '提示',
      content: '应用将重启以完成更新',
      showCancel: false,
      complete: () => {
        plus.runtime.restart()
      },
    })
  } else {
    // 检查更新，参数：{ 当前版本号，跳转到更新页面的url }
    getPropertyInfo()
    // closeSplashscreen();
  }
}

export function getPropertyInfo(callBack) {
  // #ifdef APP-PLUS
  let url
  plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
    console.log('widgetInfo：' + JSON.stringify(widgetInfo))
    console.log(plus.runtime.version)
    url = `${versionInfo.checkHotVersion}${plus.runtime.version}/${versionCode}/`
    if (plus.os.name.toLowerCase() === 'android') {
      url += versionInfo.key_android
    } else {
      url += versionInfo.key_ios
    }
    console.log('[Check Url]:' + url)
    checkVersion(url, callBack)
  })
  // #endif
}

export function checkVersion(url, callBack) {
  uni.request({
    url,
    method: 'POST',
    data: {},
    success: (response) => {
      response = response.data
      console.log('update.response.result:', response)
      if (response.result && response.result.upgrade) {
        if (response.result.upgradeSourceFile.match(RegExp(/.wgt/))) {
          // 资源热更新
          console.log('资源热更新')
          callBack &&
            callBack({
              updateType: 'hotUpdate',
              data: response,
            })
          createTask(docUrl + 'doc/' + response.result.upgradeSourceFile)
        } else {
          // 整包更新
          closeSplashscreen()
          if (response.result.forceUpdate) {
            uni.navigateTo({
              url: '/pages/update/index?result=' + JSON.stringify(response.result),
            })
          } else {
            uni.showModal({
              title: '发现新版本',
              content:
                '有新版本可用 (版本号:' + response.result.currentVersion + ')，请问您是否更新？',
              success: (res) => {
                if (res.confirm) {
                  uni.navigateTo({
                    url: '/pages/update/index?result=' + JSON.stringify(response.result),
                  })
                } else if (res.cancel) {
                  console.log('取消')
                }
              },
            })
          }
        }
      } else {
        closeSplashscreen()
        callBack &&
          callBack({
            updateType: 'notUpdate',
            data: response,
          })
        console.log('当前已是最新版本，无需更新')
      }
    },
    fail: (e) => {
      console.log('更新版本接口error:', e)
      closeSplashscreen()
    },
  })
}

// 开始下载任务
export function createTask(downloadLink) {
  console.log('downloadFile start')
  uni.downloadFile({
    url: downloadLink,
    success: (resp) => {
      if (resp.statusCode === 200) {
        // 保存下载的安装包
        uni.saveFile({
          tempFilePath: resp.tempFilePath,
          success: (res) => {
            console.log('downloadFile suc')
            // 进行安装
            installPackge(res.savedFilePath)
          },
        })
      } else {
        closeSplashscreen()
      }
    },
    fail: (resp) => {
      closeSplashscreen()
    },
  })
}

export function installPackge(packgePath) {
  // 安装更新
  console.log('开始安装wgt文件')
  plus.runtime.install(
    packgePath,
    {
      force: true,
    },
    function () {
      console.log('安装wgt文件成功！应用将重启以完成更新')
      plus.runtime.restart()
      setTimeout(() => {
        closeSplashscreen()
      }, 100)
    },
    function (e) {
      console.log('安装wgt文件失败[' + e.code + ']：' + e.message)
      plus.runtime.restart()
      setTimeout(() => {
        closeSplashscreen()
      }, 100)
    },
  )
}

// 关闭启动页
async function closeSplashscreen() {
  /// 如果网络不好10秒后关闭启动页
  setTimeout(() => {
    plus.navigator.closeSplashscreen()
  }, 10000)
  // await Vue.prototype.$onLaunched
  setTimeout(() => {
    plus.navigator.closeSplashscreen()
  }, 300)
}
