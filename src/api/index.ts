import { http, uniFileUpload } from '@/utils/http'

const requestApi = (url, params, header = {}) => {
  return http({
    url,
    method: 'POST',
    data: params,
    header,
  })
}
export const login = (params) => {
  return http({
    url: 'login',
    method: 'POST',
    data: params,
    header: {},
  })
}
export const userApi = {
  /** 获取用户列表 */
  list: (params) => requestApi('rest/user/list', params),
  enabled: (params) => requestApi('rest/user/enabled', params),
  privileges: (params) => requestApi('rest/user/privileges', params),
  configPrivileges: (params) => requestApi('rest/user/configPrivileges', params),
  resetPassword: (params) => requestApi('rest/user/resetPassword', params),
}

export const authApi = {
  getUserInfo: (params) => requestApi('rest/auth/getUserInfo', params),
  logout: (params) => requestApi('rest/auth/logout', params),
}

/** 公钥获取 */
export const getPub = (params) => {
  return http({
    url: 'rest/auth/getPub',
    method: 'POST',
    data: params,
    header: {},
  })
}

/** 组织 */
export const orgApi = {
  list: (params) => requestApi('rest/org/list', params),
  save: (params) => requestApi('rest/org/save', params),
  privileges: (params) => requestApi('rest/org/privileges', params),
  configPrivileges: (params) => requestApi('rest/org/configPrivileges', params),
  delete: (params) => requestApi('rest/org/delete', params),
}

/** 字典 */
export const dicApi = {
  list: (params) => requestApi('rest/dic/list', params),
  save: (params) => requestApi('rest/dic/save', params),
  delete: (params) => requestApi('rest/dic/delete', params),
}

/** 权限 */
export const privilegeApi = {
  list: (params) => requestApi('rest/privilege/list', params),
  save: (params) => requestApi('rest/privilege/save', params),
}

/** 角色 */
export const roleApi = {
  list: (params) => requestApi('rest/role/list', params),
  save: (params) => requestApi('rest/role/save', params),
  delete: (params) => requestApi('rest/role/delete', params),
  config: (params) => requestApi('rest/role/config', params),
  privileges: (params) => requestApi('rest/role/privileges', params),
}

/** 日志 */
export const logApi = {
  list: (params) => requestApi('rest/log/list', params),
}

export const commonApi = {
  getDictMap: (params: any) => requestApi('rest/dic/getDicMap', params), // 获取所有字典map对象
  uploadDoc: (params: any) => requestApi('rest/doc/uploadDoc', params), // 上传文件
  getPicture: (params: any) => requestApi('rest/doc/attachList', params), // 获取文件
  getServerUrl: (params: any) => requestApi('rest/doc/serverUrl', params), // 获取前缀
}
/** 车辆管理 */
export const carApi = {
  list: (params: any) => requestApi('rest/car/list', params), // 列表
  save: (params: any) => requestApi('rest/car/save', params), // 新增
}
/** 设备管理 */
export const equipmentApi = {
  list: (params: any) => requestApi('rest/deviceResource/list', params), // 列表
  save: (params: any) => requestApi('rest/deviceResource/save', params), // 新增
}
/** 人员管理 */
export const personApi = {
  list: (params: any) => requestApi('rest/person/list', params), // 列表
  save: (params: any) => requestApi('rest/person/save', params), // 新增
}
/** 基地管理 */
export const baseApi = {
  list: (params: any) => requestApi('rest/based/list', params), // 列表
  save: (params: any) => requestApi('rest/based/save', params), // 新增
}
/** 设施管理 */
export const structureResourceApi = {
  list: (params: any) => requestApi('rest/structureResource/list', params), // 设施树查询
}
/** 资产管理 */
export const assetcApi = {
  list: (params: any) => requestApi('rest/assetc/list', params), // 列表
  save: (params: any) => requestApi('rest/assetc/save', params), // 新增
  typeList: (params: any) => requestApi('rest/assetType/list', params), // 资产类型列表
  diyList: (params: any) => requestApi('rest/assetType/diyList', params), // 资产类型列表
}
/** 项目管理 */
export const projectManageApi = {
  list: (params: any) => requestApi('rest/projectManage/list', params),
  get: (params: any) => requestApi('rest/projectManage/get', params),
  getProjectCars: (params: any) => requestApi('rest/projectManage/getProjectCars', params),
  getProjectPersons: (params: any) => requestApi('rest/projectManage/getProjectPersons', params),
  getProjectDevices: (params: any) => requestApi('rest/projectManage/getProjectDevices', params),
  getProjectStructures: (params: any) =>
    requestApi('rest/projectManage/getProjectStructures', params),
  save: (params: any) => requestApi('rest/projectManage/save', params),
  disable: (params: any) => requestApi('rest/projectManage/disable', params),
  renewLease: (params: any) => requestApi('rest/projectManage/renewLease', params),
  getSysArea: (params: any) => requestApi('rest/projectManage/getSysArea', params),
  delete: (params: any) => requestApi('rest/projectManage/delete', params),
}

/** 测试用 用来测proForm提交时候的参数 */
export const ttttestApi = {
  save: (params: any) => requestApi('rest/ttttestApi/save', params),
}

/** 巡检计划 */
export const inspectionPlanApi = {
  list: (params: any) => requestApi('rest/inspectionPlan/list', params),
  save: (params: any) => requestApi('rest/inspectionPlan/save', params),
  get: (params: any) => requestApi('rest/inspectionPlan/get', params),
  delete: (params: any) => requestApi('rest/inspectionPlan/delete', params),
  backSave: (params: any) => requestApi('rest/inspectionPlanBack/save', params),
  viewScheduling: (params: any) => requestApi('rest/inspectionPlan/viewScheduling', params), // 查看排班
  planSafeCommunication: (params: any) =>
    requestApi('rest/inspectionPlan/planSafeCommunication', params), // 安全交底
  inspectionPlanStartExecute: (params: any) =>
    requestApi('rest/inspectionPlan/inspectionPlanStartExecute', params), // 开始作业(计划执行)
  inspectionPlanEndExecute: (params: any) =>
    requestApi('rest/inspectionPlan/inspectionPlanEndExecute', params), // 结束作业(计划执行)
  planExecuteDetail: (params: any) => requestApi('rest/inspectionPlan/planExecuteDetail', params), // 作业详情(病害列表,检查内容)
  getInspectionPlanStructure: (params: any) =>
    requestApi('rest/inspectionPlan/getInspectionPlanStructure', params), // 获取当前巡检计划可选择的路格
  inspectionPlanTakeOrder: (params: any) => requestApi('rest/inspectionPlan/inspectionPlanTakeOrder', params), // 接单
}
/** 巡检计划病害 */
export const inspectionPlanDiseaseApi = {
  save: (params: any) => requestApi('rest/inspectionPlanDisease/save', params),
}

/** 计划执行 */
export const inspectionPlanExecuteApi = {
  get: (params: any) => requestApi('rest/inspectionPlanExecute/get', params),
}

/** 病害类型 */
export const diseaseTypeApi = {
  list: (params: any) => requestApi('rest/diseaseType/list', params),
}

/** 病害类型参数 */
export const diseaseTypeParamApi = {
  list: (params: any) => requestApi('rest/diseaseTypeParam/list', params),
}
/** 微信程序相关接口 */
export const wxMsgPushApi = {
  getAppletUserInfo: (params: any) => requestApi('rest/wxMsgPush/getAppletUserInfo', params),
  appletAndSysUserSave: (params: any, header: any = {}) =>
    requestApi('rest/wxMsgPush/appletAndSysUserSave', params, header),
  appletUserDelete: (params: any) => requestApi('rest/wxMsgPush/appletUserDelete', params),
}
/** 微信登录 */
export const wxLoginApi = {
  weChatAppletsLogin: (params: any) => requestApi('rest/wxLogin/weChatAppletsLogin', params),
}
export const bigScreenDiseaseApi = {
  bigScreeDiseaseList: (params: any) =>
    requestApi('rest/bigScreenDisease/bigScreeDiseaseList', params),
  diseaseCount: (params: any) => requestApi('rest/bigScreenDisease/diseaseCount', params),
  compareHighRiskDiseaseCount: (params: any) =>
    requestApi('rest/bigScreenDisease/compareHighRiskDiseaseCount', params),
}
export const overviewApi = {
  // 获取计划详情
  bigScreenPlanById: (params: any) => requestApi('rest/overview/bigScreenPlanById', params),
  // 车辆和人员等设备的历史轨迹
  getHistoryLocation: (params: any) => requestApi('rest/car/getHistoryLocation', params),
  /** 病害全流程 */
  diseaseProcessStatistics: (params: any) =>
    requestApi('rest/overview/diseaseProcessStatistics', params),
  /** 巡检智报 */
  inspectionIntelligence: (params: any) =>
    requestApi('rest/overview/inspectionIntelligence', params),
  roadEvaluate: (params: any) => requestApi('rest/overview/roadEvaluate', params),
}
export const bigScreenEvaluateApi = {
  // 大屏评价界面-路段技术状况评价-根据指标筛选
  roadSectionSituation: (params: any) =>
    requestApi('rest/bigScreenEvaluate/roadSectionSituation', params),
}
export const sysUserDiyApi = {
  projectsByCurrentUserId: (params: any) =>
    requestApi('rest/sysUserDiy/projectsByCurrentUserId', params), // 根据当前用户权限返回项目列表
}
