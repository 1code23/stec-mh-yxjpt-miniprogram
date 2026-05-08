<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '软件更新',
  },
}
</route>
<template>
  <view class="flex-column">
    <view class="text-center">
      <image class="logo" :src="logo" />
      <view class="mainInfo">
        <text class="title">{{ latest.currentVersion }}</text>
      </view>
      <text class="line" />
    </view>
    <view>
      <view class="infoContentTitle">
        <text class="icon iconfont">&#xe6a8;</text>
        <text class="infoTitle">更新摘要</text>
      </view>
      <view class="infoContent">
        <text class="updateInfo" v-for="(item, index) in updateList" :key="index">{{ item }}</text>
      </view>
    </view>
    <view>
      <view class="infoContentTitle">
        <text class="icon iconfont">&#xe61a;</text>
        <text class="infoTitle">更新时间</text>
      </view>
      <view class="infoContent">
        <text class="updateInfo">
          {{ latest.upgradeTime }}
        </text>
      </view>
    </view>
    <view class="minorContent bottom_aera">
      <view v-if="startProgress" class="smallTitle">
        <text>下载进度:{{ downloadProgress }}%</text>
        <progress :percent="downloadProgress" stroke-width="4" />
      </view>
      <button v-if="!startProgress" type="primary" @click="handleUpdate()">立即更新</button>
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
const docUrl = 'https://tech.suitbim.com/stec-platform-doc/'
const appStorePrefix = 'itms-services://?action=download-manifest&url='
export default {
  components: {},
  data() {
    return {
      info: '正在加载', // 主标题显示版本号
      latest: {
        upgradeTime: '',
      }, // 版本信息
      logo: '',
      packgePath: null, // 更新包的文件地址
      downloadTask: null, // 下载任务
      downloadProgress: 0, // 下载进度
      updateList: [],
      buttonLoading: false, // 加载 - 标记
      installed: false, // 是否执行了安装 - 标记
      startProgress: false, // 下载进行 - 标记
    }
  },
  onBackPress(e) {
    return true
  },
  onLoad(option) {
    this.latest = JSON.parse(option.result)
    if (this.latest.upgradeLog) {
      this.updateList = this.latest.upgradeLog.split(' ')
    }
    this.logo = docUrl + this.latest.appIcon
  },
  // 如果用户下载后没有完成安装，却回到app，则执行这里
  onShow() {
    if (this.installed === true && this.packgePath) {
      this.installed = false
      this.haveDownloaded()
    }
  },
  // 用户关闭页面时检查是否存在下载任务
  onUnload() {
    if (this.downloadTask) {
      this.closeTask()
      this.showToast('更新被取消')
    }
  },
  // 下拉刷新更新
  onPullDownRefresh() {},
  methods: {
    // 封装个Toast方便用
    showToast(text) {
      uni.showToast({
        title: text,
        duration: 3000,
        icon: 'none',
      })
    },
    installPackge() {
      // 安装更新
      plus.runtime.install(this.packgePath, {
        force: true,
      })
      this.installed = true
      // 保存更新记录到stroage，方便下次启动app时删除安装包
      uni.setStorage({
        key: 'updated',
        data: {
          completed: true,
          packgePath: this.packgePath,
        },
        success: (res) => {
          console.log('成功保存更新记录')
        },
      })
      // 判断是否为热更新（判断文件名中是否含有.wgt）
      if (this.packgePath.match(RegExp(/.wgt/))) {
        this.installed = false
        uni.showModal({
          title: '提示',
          content: '应用将重启以完成更新',
          showCancel: false,
          complete: () => {
            plus.runtime.restart()
          },
        })
      }
    },
    // 已经下载了更新包但是没有安装
    haveDownloaded() {
      uni.showModal({
        title: '更新尚未完成',
        content: '您已下载更新包，但是还没有完成安装，请问是否要继续安装更新包呢？',
        success: (res) => {
          if (res.confirm) {
            // 安装
            this.installPackge()
          } else if (res.cancel) {
            this.showToast('更新被取消')
          }
        },
      })
    },
    // 关闭下载任务
    closeTask() {
      this.downloadTask.abort()
      this.downloadTask = null
      this.startProgress = false
    },
    // 开始下载任务
    createTask(downloadLink) {
      // 判断是否已经存在任务
      if (this.packgePath) {
        this.haveDownloaded()
      } else {
        this.downloadProgress = 0
        this.startProgress = true
        // 创建下载任务对象
        this.downloadTask = uni.downloadFile({
          url: downloadLink,
          success: (res) => {
            if (res.statusCode === 200) {
              // 保存下载的安装包
              uni.saveFile({
                tempFilePath: res.tempFilePath,
                success: (res) => {
                  this.packgePath = res.savedFilePath
                  // 进行安装
                  this.installPackge()
                  // 任务完成，关闭下载任务
                  this.closeTask()
                },
              })
            }
          },
        })
        // 进度条更新
        this.downloadTask.onProgressUpdate((res) => {
          this.downloadProgress = res.progress
        })
      }
    },
    handleUpdate() {
      // 判断系统类型
      if (plus.os.name.toLowerCase() === 'android') {
        if (this.latest.upgradeSourceFile) {
          // 安卓：创建下载任务
          this.createTask(docUrl + 'doc/' + this.latest.upgradeSourceFile)
        } else {
          this.showToast('未找到下载地址')
        }
      } else {
        if (this.latest.upgradeSourceFile) {
          // 我这里默认#也是没有地址，请根据业务自行修改
          // 苹果(A)：进行热更新（如果iosLink是wgt更新包的下载地址）判断文件名中是否含有.wgt
          console.log('iosLink' + JSON.stringify(this.latest))
          if (this.latest.upgradeSourceFile.match(RegExp(/.wgt/))) {
            this.createTask(docUrl + 'doc/' + this.latest.upgradeSourceFile)
          } else {
            // 苹果(B)：打开商店链接（如果iosLink是苹果商店的地址）
            console.log(
              'iosUrl:' + appStorePrefix + docUrl + 'doc/' + this.latest.upgradeSourceFile,
            )
            plus.runtime.openURL(appStorePrefix + docUrl + 'doc/' + this.latest.upgradeSourceFile)
          }
        } else {
          this.showToast('未找到ios商店地址')
        }
      }
    },
  },
}
</script>

<style>
.flex-column {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.minorContent {
  width: 650rpx;
  padding: 0 50rpx;
}

.process {
  margin-top: 200rpx;
  margin-left: 30%;
}

.icon {
  font-size: 30px;
  color: #007aff;
}

.logo {
  width: 200rpx;
  height: 200rpx;
  margin-top: 100rpx;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #373737;
}

.infoTitle {
  padding-left: 15rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #373737;
}

.tip {
  font-size: 28rpx;
  color: #7e7e83;
  vertical-align: text-top;
}

.bottom_aera {
  position: absolute;
  bottom: 0;
  height: 12%;
}

.line {
  padding: 0 600rpx;
  border-bottom: 2rpx solid #d8d8d8;
}

.infoPic {
  width: 50rpx;
  height: 50rpx;
}

.infoContentTitle {
  display: flex;
  align-items: center;
  padding: 40rpx 40rpx;
}

.infoContent {
  display: flex;
  align-items: center;
}

.updateInfo {
  padding: 0 80rpx;
  font-size: 28rpx;
  color: #7e7e83;
}

.smallTitle {
  padding: 20rpx 0;
  font-size: 26rpx;
  font-weight: 500;
  line-height: 1.5;
  color: #888;
}
</style>
