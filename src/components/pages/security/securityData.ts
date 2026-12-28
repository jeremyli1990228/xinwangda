/* 智慧安防原型数据层：设备台账、视频监控、告警、重点区域、人车轨迹
   数据按「需规 6.3.5.1 + 文档1 目标规格」统一口径构造，首页/设备/告警/视频/轨迹共享同一批数据 */

import lobbyImg from '../../../assets/security/lobby.jpg'
import serverImg from '../../../assets/security/serverroom.jpg'
import cafeImg from '../../../assets/security/cafe.jpg'
import labImg from '../../../assets/security/lab.jpg'
import testbenchImg from '../../../assets/security/testbench.jpg'
import suiteImg from '../../../assets/security/suite.jpg'
import aerialImg from '../../../assets/security/aerial.jpg'
import atriumImg from '../../../assets/security/atrium.jpg'
import parkdayImg from '../../../assets/security/parkday.jpg'
import corridorImg from '../../../assets/security/corridor.jpg'
import nightImg from '../../../assets/security/night.jpg'

export const FEED_IMAGES: Record<string, string> = {
  lobby: lobbyImg,
  server: serverImg,
  cafe: cafeImg,
  lab: labImg,
  testbench: testbenchImg,
  suite: suiteImg,
  aerial: aerialImg,
  atrium: atriumImg,
  parkday: parkdayImg,
  corridor: corridorImg,
  night: nightImg
}

export const TODAY = '2026-12-23'

export type DeviceStatus = '在线' | '故障' | '离线'
export type BuildingKey = 'A' | 'B' | 'C' | 'D' | 'OUT'

export type BuildingInfo = {
  id: BuildingKey
  title: string
  short: string
  floors: number
  total: number
  online: number
  fault: number
  offline: number
  floorsLabel: string[]
}

const floorLabels = (n: number, topLabel?: string) => {
  const arr: string[] = []
  for (let i = 1; i <= n; i++) arr.push(i === n && topLabel ? topLabel : `${i}F`)
  return arr
}

export const BUILDINGS: BuildingInfo[] = [
  { id: 'A', title: '总部大厦', short: 'A座', floors: 21, total: 3860, online: 320, fault: 2, offline: 3538, floorsLabel: floorLabels(21, '21F 董事层') },
  { id: 'B', title: '创新中心', short: 'B座', floors: 11, total: 2412, online: 186, fault: 1, offline: 2225, floorsLabel: floorLabels(11, '11F 屋顶花园') },
  { id: 'C', title: '人才公寓', short: 'C座', floors: 17, total: 3208, online: 165, fault: 2, offline: 3041, floorsLabel: floorLabels(17) },
  { id: 'D', title: '研发中心', short: 'D座', floors: 9, total: 1980, online: 102, fault: 1, offline: 1877, floorsLabel: floorLabels(9) },
  { id: 'OUT', title: '公共区域', short: '园区室外', floors: 1, total: 1884, online: 58, fault: 0, offline: 1826, floorsLabel: ['室外 / 地下'] }
]

export const BUILDING_MAP: Record<BuildingKey, BuildingInfo> = BUILDINGS.reduce((acc, b) => {
  acc[b.id] = b
  return acc
}, {} as Record<BuildingKey, BuildingInfo>)

/** 需规 5.2.3 表4：8 类重点监控设备 489 路 */
export type VideoCategory = { key: string; label: string; short: string; quota: number; models: string[] }
export const VIDEO_CATEGORIES: VideoCategory[] = [
  { key: 'dome', label: '高清红外半球摄像机', short: '红外半球', quota: 57, models: ['DH-IPC-HDBW3441R', 'DH-IPC-HDBW5442R'] },
  { key: 'bullet', label: '高清红外枪型摄像机', short: '红外枪机', quota: 294, models: ['DH-IPC-HFW5443M', 'DH-IPC-HFW3441M'] },
  { key: 'face', label: '高清数字人脸识别摄像机', short: '人脸识别', quota: 60, models: ['DH-IPC-HDBW8441F', 'DH-IPC-HFW8441F'] },
  { key: 'elevator', label: '高清数字电梯摄像机', short: '数字电梯', quota: 18, models: ['DH-IPC-HDBW3231E', 'DH-IPC-HDBW4231E'] },
  { key: 'track', label: '红外半球摄像机（轨迹+人脸）', short: '轨迹半球', quota: 12, models: ['DH-IPC-HDBW5441T', 'DH-IPC-HDBW7441T'] },
  { key: 'perimeter', label: '室外周界/越界摄像头', short: '周界/越界', quota: 30, models: ['DH-IPC-HFW5443Z', 'DH-SD-6C3425'] },
  { key: 'structured', label: '室外结构化摄像机（抓拍+拾音）', short: '结构化抓拍', quota: 10, models: ['DH-IPC-HFW8443S', 'DH-IPC-HFW7443S'] },
  { key: 'highfall', label: '高空抛物摄像头', short: '高空抛物', quota: 8, models: ['DH-IPC-HFW5443H', 'DH-IPC-HDBW5443H'] }
]
export const VIDEO_CATEGORY_MAP: Record<string, VideoCategory> = VIDEO_CATEGORIES.reduce((acc, c) => {
  acc[c.key] = c
  return acc
}, {} as Record<string, VideoCategory>)

export type DeviceTag = '重点区域' | '高空抛物' | '周界' | '出入口' | '电梯' | '反向寻车' | '动环' | '人脸识别'
export const DEVICE_TAGS: DeviceTag[] = ['重点区域', '高空抛物', '周界', '出入口', '电梯', '反向寻车', '动环', '人脸识别']

export type Device = {
  id: number
  code: string
  name: string
  categoryKey: string
  category: string
  type: string
  model: string
  status: DeviceStatus
  building: BuildingKey
  buildingName: string
  floor: number
  floorLabel: string
  area: string
  tags: DeviceTag[]
  keyAreaId?: string
  ptz: boolean
  firmware: string
  startDate: string
  scene: string
  lastOnline: string
}

export type KeyAreaSpec = {
  id: string
  name: string
  address: string
  area: string
  building: BuildingKey | 'PARK'
  floor: number
  buildingLabel: string
  creator: string
  createdAt: string
  coord: [number, number]
  cameraNames: string[]
}

const KEY_AREA_BASE: KeyAreaSpec[] = [
  {
    id: 'K1',
    name: '危化品仓库',
    address: '研发中心 D 栋 1F 东侧 108 室',
    area: 'D栋 / 1F',
    building: 'D',
    floor: 1,
    buildingLabel: 'D栋',
    creator: '王金波',
    createdAt: '2026-03-12 10:20:00',
    coord: [128.5, 64.2],
    cameraNames: ['D栋-1F-危化品仓库-东门', 'D栋-1F-危化品仓库-西门', 'D栋-1F-危化品仓库-货架通道', 'D栋-1F-危化品仓库-称重区', 'D栋-1F-易燃品储存柜', 'D栋-1F-危化品仓库-出入口人脸']
  },
  {
    id: 'K2',
    name: '配电房',
    address: '研发中心 D 栋 1F 西侧 103 室',
    area: 'D栋 / 1F',
    building: 'D',
    floor: 1,
    buildingLabel: 'D栋',
    creator: '王金波',
    createdAt: '2026-03-12 10:36:00',
    coord: [42.0, 58.5],
    cameraNames: [
      'D栋-1F-配电房-主控柜',
      'D栋-1F-配电房-高压柜',
      'D栋-1F-配电房-变压器区',
      'D栋-1F-配电房-电缆夹层',
      'D栋-1F-配电房-温湿度监测',
      'D栋-1F-配电房-值班室',
      'D栋-1F-配电房-出入口'
    ]
  },
  {
    id: 'K3',
    name: '电池仓库',
    address: '研发中心 D 栋 2F 北侧 205 室',
    area: 'D栋 / 2F',
    building: 'D',
    floor: 2,
    buildingLabel: 'D栋',
    creator: '李成维',
    createdAt: '2026-04-08 09:15:00',
    coord: [96.4, 32.8],
    cameraNames: ['D栋-2F-电池仓库-北通道', 'D栋-2F-电池仓库-货架区', 'D栋-2F-电池仓库-出入口']
  },
  {
    id: 'K4',
    name: '核心机房',
    address: '研发中心 D 栋 4F 计算机房 402 室',
    area: 'D栋 / 4F',
    building: 'D',
    floor: 4,
    buildingLabel: 'D栋',
    creator: '王金波',
    createdAt: '2026-04-08 10:02:00',
    coord: [158.2, 82.6],
    cameraNames: ['D栋-4F-核心机房-冷通道', 'D栋-4F-核心机房-机柜区']
  },
  {
    id: 'K5',
    name: '地下车库充电区',
    address: '公共区域 地下车库 B1 充电桩区域',
    area: '公共区域 / 地下停车场',
    building: 'OUT',
    floor: 1,
    buildingLabel: '公共区域',
    creator: '李成维',
    createdAt: '2026-04-20 16:40:00',
    coord: [74.5, 88.0],
    cameraNames: ['地库B1-充电区-结构化抓拍01', '地库B1-充电区-充电桩通道']
  },
  {
    id: 'K6',
    name: '屋顶篮球场',
    address: '创新中心 B 栋 11F 屋顶运动花园',
    area: 'B栋 / 11F',
    building: 'B',
    floor: 11,
    buildingLabel: 'B栋',
    creator: '李成维',
    createdAt: '2026-05-06 14:28:00',
    coord: [188.0, 46.0],
    cameraNames: ['B栋-11F-屋顶篮球场-周界', 'B栋-11F-屋顶篮球场-全景']
  }
]

type SeedInput = {
  name: string
  building: BuildingKey
  floor: number
  categoryKey: string
  status: DeviceStatus
  tags: DeviceTag[]
  keyAreaId?: string
  ptz?: boolean
  scene?: string
  model?: string
  area?: string
}

const seedSpecs: SeedInput[] = []
// —— 重点区域 22 路（按 6 个点位，报警次数与绑定数量保持一致） ——
const seedKeyCameraMap: { k: string; cat: string; status: DeviceStatus; ptz?: boolean; scene: string; extraTags?: DeviceTag[] }[] = [
  // K1 危化品仓库（6）：4 在线 + 1 离线 + 1 故障
  { k: 'K1', cat: 'bullet', status: '在线', ptz: true, scene: 'server' },
  { k: 'K1', cat: 'bullet', status: '在线', ptz: true, scene: 'server' },
  { k: 'K1', cat: 'dome', status: '在线', scene: 'corridor' },
  { k: 'K1', cat: 'bullet', status: '离线', ptz: true, scene: 'server' },
  { k: 'K1', cat: 'dome', status: '在线', scene: 'server' },
  { k: 'K1', cat: 'face', status: '故障', scene: 'lobby' },
  // K2 配电房（7）：5 在线 + 2 离线
  { k: 'K2', cat: 'dome', status: '在线', scene: 'server' },
  { k: 'K2', cat: 'dome', status: '在线', scene: 'server' },
  { k: 'K2', cat: 'bullet', status: '在线', ptz: true, scene: 'server' },
  { k: 'K2', cat: 'bullet', status: '离线', ptz: true, scene: 'corridor' },
  { k: 'K2', cat: 'track', status: '在线', scene: 'corridor' },
  { k: 'K2', cat: 'dome', status: '离线', scene: 'server' },
  { k: 'K2', cat: 'bullet', status: '在线', ptz: true, scene: 'server' },
  // K3 电池仓库（3）
  { k: 'K3', cat: 'dome', status: '在线', scene: 'server' },
  { k: 'K3', cat: 'bullet', status: '在线', ptz: true, scene: 'lab' },
  { k: 'K3', cat: 'bullet', status: '在线', ptz: true, scene: 'corridor' },
  // K4 核心机房（2）
  { k: 'K4', cat: 'dome', status: '在线', scene: 'server' },
  { k: 'K4', cat: 'bullet', status: '在线', ptz: true, scene: 'server' },
  // K5 地下车库充电区（2）
  { k: 'K5', cat: 'structured', status: '在线', ptz: true, scene: 'night' },
  { k: 'K5', cat: 'bullet', status: '在线', ptz: true, scene: 'night' },
  // K6 屋顶篮球场（2）
  { k: 'K6', cat: 'perimeter', status: '在线', ptz: true, scene: 'parkday' },
  { k: 'K6', cat: 'bullet', status: '在线', ptz: true, scene: 'parkday' }
]
let seedCursor = 0
KEY_AREA_BASE.forEach((ka) => {
  ka.cameraNames.forEach((name) => {
    const s = seedKeyCameraMap[seedCursor++] || { k: ka.id, cat: 'dome', status: '在线', scene: 'corridor' }
    seedSpecs.push({
      name,
      building: ka.building === 'PARK' ? 'OUT' : ka.building,
      floor: ka.floor,
      categoryKey: s.cat,
      status: s.status,
      tags: ['重点区域', ...(s.extraTags || [])],
      keyAreaId: ka.id,
      ptz: s.ptz,
      scene: s.scene,
      area: ka.buildingLabel
    })
  })
})

// —— 非重点区域展示设备（22 路）——
const showcaseSeeds: SeedInput[] = [
  { name: 'A栋-1F-迎宾大堂入口', building: 'A', floor: 1, categoryKey: 'face', status: '在线', tags: ['出入口', '人脸识别'], scene: 'lobby', ptz: false },
  { name: 'A栋-3F-指挥中心东门', building: 'A', floor: 3, categoryKey: 'bullet', status: '在线', tags: [], scene: 'corridor', ptz: true },
  { name: 'A栋-9F-厕所门口', building: 'A', floor: 9, categoryKey: 'face', status: '在线', tags: ['人脸识别'], scene: 'corridor', ptz: false },
  { name: 'A栋-9F-电梯厅', building: 'A', floor: 9, categoryKey: 'elevator', status: '在线', tags: ['电梯'], scene: 'lobby', ptz: false },
  { name: 'A栋-7F-货梯3通道', building: 'A', floor: 7, categoryKey: 'elevator', status: '在线', tags: ['电梯'], scene: 'corridor', ptz: false },
  { name: 'A栋-21F-董事会议层', building: 'A', floor: 21, categoryKey: 'track', status: '在线', tags: ['人脸识别'], scene: 'suite', ptz: false },
  { name: 'A栋-1F-访客登记台', building: 'A', floor: 1, categoryKey: 'track', status: '在线', tags: ['人脸识别'], scene: 'lobby', ptz: false },
  { name: 'A栋-5F-协同办公南区', building: 'A', floor: 5, categoryKey: 'dome', status: '离线', tags: [], scene: 'lab', ptz: false },
  { name: 'B栋-1F-咖啡厅', building: 'B', floor: 1, categoryKey: 'dome', status: '在线', tags: [], scene: 'cafe', ptz: false },
  { name: 'B栋-3F-多功能厅', building: 'B', floor: 3, categoryKey: 'bullet', status: '在线', tags: [], scene: 'lobby', ptz: true },
  { name: 'B栋-1F-食堂刷卡区', building: 'B', floor: 1, categoryKey: 'dome', status: '在线', tags: [], scene: 'cafe', ptz: false },
  { name: 'B栋-2F-路演厅入口', building: 'B', floor: 2, categoryKey: 'face', status: '在线', tags: ['出入口', '人脸识别'], scene: 'atrium', ptz: false },
  { name: 'C栋-1F-公寓大堂', building: 'C', floor: 1, categoryKey: 'face', status: '在线', tags: ['出入口', '人脸识别'], scene: 'lobby', ptz: false },
  { name: 'C栋-8F-客房走廊', building: 'C', floor: 8, categoryKey: 'dome', status: '在线', tags: [], scene: 'suite', ptz: false },
  { name: 'C栋-12F-电梯厅', building: 'C', floor: 12, categoryKey: 'elevator', status: '离线', tags: ['电梯'], scene: 'corridor', ptz: false },
  { name: '东侧围墙-周界01', building: 'OUT', floor: 1, categoryKey: 'perimeter', status: '在线', tags: ['周界'], scene: 'parkday', ptz: true, area: '园区室外' },
  { name: '北侧围墙-周界02', building: 'OUT', floor: 1, categoryKey: 'perimeter', status: '离线', tags: ['周界'], scene: 'night', ptz: true, area: '园区室外' },
  { name: '北门-人脸识别机01', building: 'OUT', floor: 1, categoryKey: 'face', status: '在线', tags: ['出入口', '人脸识别'], scene: 'parkday', ptz: false, area: '园区室外' },
  { name: '园区中庭-高空抛物01', building: 'OUT', floor: 1, categoryKey: 'highfall', status: '在线', tags: ['高空抛物', '周界'], scene: 'atrium', ptz: false, area: '园区中庭' },
  { name: 'B栋屋顶-高空抛物02', building: 'OUT', floor: 1, categoryKey: 'highfall', status: '离线', tags: ['高空抛物'], scene: 'parkday', ptz: false, area: '园区室外' },
  { name: '地下车库-入口道闸抓拍', building: 'OUT', floor: 1, categoryKey: 'structured', status: '在线', tags: ['出入口', '反向寻车'], scene: 'night', ptz: true, area: '地下停车场' },
  { name: '主干道路-结构化抓拍01', building: 'OUT', floor: 1, categoryKey: 'structured', status: '在线', tags: ['周界'], scene: 'parkday', ptz: true, area: '主干道路' },
  { name: '地库B1-反向寻车01', building: 'OUT', floor: 1, categoryKey: 'structured', status: '在线', tags: ['反向寻车'], scene: 'night', ptz: true, area: '地下停车场' },
  { name: 'D栋-9F-网络机房走廊', building: 'D', floor: 9, categoryKey: 'bullet', status: '在线', tags: [], scene: 'server', ptz: true }
]
showcaseSeeds.forEach((s) => seedSpecs.push(s))

const pickScene = (name: string, categoryKey: string, building: BuildingKey): string => {
  if (/咖啡|食堂/.test(name)) return 'cafe'
  if (/机房|配电|服务器/.test(name)) return 'server'
  if (/实验/.test(name)) return 'lab'
  if (/测试/.test(name)) return 'testbench'
  if (/公寓|客房|卧室|套房/.test(name)) return 'suite'
  if (/电梯|货梯/.test(name)) return 'lobby'
  if (/中庭|高空/.test(name)) return 'atrium'
  if (/车库|停车场/.test(name)) return 'night'
  if (/周界|围墙|道路|篮球|出入口|北门|东门/.test(name)) return 'parkday'
  if (/大厅|大堂/.test(name)) return 'lobby'
  if (categoryKey === 'face' || categoryKey === 'track') return building === 'OUT' ? 'parkday' : 'lobby'
  if (categoryKey === 'structured' || categoryKey === 'perimeter') return 'parkday'
  return building === 'D' ? 'corridor' : building === 'B' ? 'atrium' : 'corridor'
}

const areaByFloor = (building: BuildingKey, _floor: number, idx: number): string => {
  if (building === 'OUT') return ['园区室外', '地下停车场', '主干道路', '园区中庭', '园区出入口'][idx % 5]
  if (building === 'A') return ['办公区', '会议层', '研发区', '综合办公区', '后勤区'][idx % 5]
  if (building === 'B') return ['创新办公区', '路演区', '多功能厅', '屋顶花园'][idx % 4]
  if (building === 'C') return ['公寓大堂', '客房层', '会客区', '共享书房'][idx % 4]
  return ['研发实验区', '仓储区', '测试区', '机房区'][idx % 4]
}

// —— 状态分布工具：按精确数量生成并打散 ——
let rngState = 20261223
const rnd = () => {
  rngState = (rngState * 1103515245 + 12345) & 0x7fffffff
  return rngState / 0x7fffffff
}
const shuffle = <T,>(arr: T[]): T[] => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

const ALL_DEVICES: Device[] = []
let devSeq = 1
const baseCode: Record<BuildingKey, number> = { A: 1000025, B: 1000031, C: 1000038, D: 1000044, OUT: 1000051 }
const categoryQuotaLeft: Record<string, number> = VIDEO_CATEGORIES.reduce((acc, c) => {
  acc[c.key] = c.quota
  return acc
}, {} as Record<string, number>)

const makeDevice = (
  name: string,
  building: BuildingKey,
  floor: number,
  categoryKey: string,
  status: DeviceStatus,
  tags: DeviceTag[],
  opts: { keyAreaId?: string; ptz?: boolean; scene?: string; model?: string; area?: string } = {}
): Device => {
  const b = BUILDING_MAP[building]
  const cat = VIDEO_CATEGORY_MAP[categoryKey]
  const idx = devSeq++
  const model = opts.model || (cat ? cat.models[idx % cat.models.length] : 'DH-IPC-HFW3441M')
  if (cat) categoryQuotaLeft[categoryKey] = Math.max(0, (categoryQuotaLeft[categoryKey] || 0) - 1)
  const code = `${baseCode[building]}$1$0$${idx}`
  return {
    id: idx,
    code,
    name,
    categoryKey: cat ? categoryKey : 'generic',
    category: cat ? cat.label : '其他安防设备',
    type: cat ? cat.label : '大华视频监控',
    model,
    status,
    building,
    buildingName: b.title,
    floor,
    floorLabel: building === 'OUT' ? '室外' : `${floor}F`,
    area: opts.area || areaByFloor(building, floor, idx),
    tags,
    keyAreaId: opts.keyAreaId,
    ptz: opts.ptz ?? (categoryKey === 'bullet' || categoryKey === 'perimeter' || categoryKey === 'structured'),
    firmware: `V${3 + (idx % 3)}.${idx % 10}.${(idx * 7) % 10}`,
    startDate: `202${4 + (idx % 2)}-${String(1 + (idx % 9)).padStart(2, '0')}-${String(1 + (idx % 26)).padStart(2, '0')}`,
    scene: opts.scene || pickScene(name, categoryKey, building),
    lastOnline: status === '在线' ? '2026-12-23 14:20:31' : status === '故障' ? '2026-12-23 11:42:08' : `2026-12-${String(18 + (idx % 5)).padStart(2, '0')} 0${idx % 9}:1${idx % 6}:22`
  }
}

// 1) 种子设备（重点区域 22 + 展示 24）：展示设备优先排列，便于台账首页呈现多楼栋混合视图
const keySeeds = seedSpecs.slice(0, 22)
const showSeeds = seedSpecs.slice(22)
;[...showSeeds, ...keySeeds].forEach((s) => {
  const tags = Array.from(new Set([...s.tags, ...(s.keyAreaId ? (['重点区域'] as DeviceTag[]) : [])]))
  ALL_DEVICES.push(makeDevice(s.name, s.building, s.floor, s.categoryKey, s.status, tags, { keyAreaId: s.keyAreaId, ptz: s.ptz, scene: s.scene, model: s.model, area: s.area }))
})

// 2) 按楼栋目标数量/在线/故障生成剩余设备
const remainingCategories: { key: string; count: number }[] = []
VIDEO_CATEGORIES.forEach((c) => {
  const left = Math.max(0, categoryQuotaLeft[c.key] || 0)
  if (left > 0) remainingCategories.push({ key: c.key, count: left })
})
let catAssignList: string[] = []
remainingCategories.forEach((rc) => {
  for (let i = 0; i < rc.count; i++) catAssignList.push(rc.key)
})
// 把核心分类均匀打散到生成设备前段，先填充 A/B/C 等楼栋
const decorateCore = <T,>(arr: T[]): T[] => shuffle(arr)
catAssignList = decorateCore(catAssignList)

const genericPrefixes: Record<BuildingKey, string[]> = {
  A: ['东侧走廊', '西侧走廊', '电梯厅', '楼梯口', '茶水间', '会议室门口', '办公区通道', '消防通道', '北侧通道', '南侧通道'],
  B: ['咖啡区', '路演厅', '培训室', '共享工位', '屋顶花园', '中庭连廊', '北侧走道', '南侧走道', '多功能厅', '车库入口'],
  C: ['公寓大堂', '客房走廊', '电梯厅', '共享书房', '会客厅', '楼梯口', '洗衣房', '健身房', '东侧走道', '西侧走道'],
  D: ['研发通道', '实验室门口', '测试区', '仓储通道', '机房走廊', '配电间', '电梯厅', '楼梯口', '北侧走道', '南侧走道'],
  OUT: ['东侧围墙', '北侧围墙', '园区中庭', '主干道路', '地下停车场', '北门出入口', '东门出入口', '篮球场', '卸货区', '绿化带']
}

BUILDINGS.forEach((b) => {
  const seedList = ALL_DEVICES.filter((d) => d.building === b.id)
  const seedOnline = seedList.filter((d) => d.status === '在线').length
  const seedFault = seedList.filter((d) => d.status === '故障').length
  const needOnline = Math.max(0, b.online - seedOnline)
  const needFault = Math.max(0, b.fault - seedFault)
  const genCount = Math.max(0, b.total - seedList.length)
  const statuses: DeviceStatus[] = []
  for (let i = 0; i < needOnline; i++) statuses.push('在线')
  for (let i = 0; i < needFault; i++) statuses.push('故障')
  while (statuses.length < genCount) statuses.push('离线')
  shuffle(statuses)
  for (let i = 0; i < genCount; i++) {
    const ck = catAssignList.length ? (catAssignList.shift() as string) : 'generic'
    const cat = VIDEO_CATEGORY_MAP[ck]
    const floor = 1 + Math.floor(rnd() * b.floors)
    const prefix = genericPrefixes[b.id][Math.floor(rnd() * genericPrefixes[b.id].length)]
    const suffix = b.id === 'OUT' ? (cat ? `${cat.short}${String(i + 1).padStart(2, '0')}` : `监控点${String(i + 1).padStart(2, '0')}`) : `${cat ? cat.short : '监控'}${String(1 + (i % 9)).padStart(2, '0')}`
    const name = b.id === 'OUT' ? `${prefix}-${suffix}` : `${b.id}栋-${floor}F-${prefix}-${suffix}`
    const tags: DeviceTag[] = []
    if (cat) {
      if (ck === 'highfall') tags.push('高空抛物')
      if (ck === 'perimeter') tags.push('周界')
      if (ck === 'face') tags.push('出入口', '人脸识别')
      if (ck === 'elevator') tags.push('电梯')
      if (ck === 'structured') tags.push('周界')
      if (ck === 'track') tags.push('人脸识别')
    }
    const dev = makeDevice(name, b.id, floor, ck, statuses[i], tags, { scene: undefined })
    ALL_DEVICES.push(dev)
  }
})

export const DEVICES: Device[] = ALL_DEVICES
export const DEVICE_BY_CODE: Record<string, Device> = DEVICES.reduce((acc, d) => {
  acc[d.code] = d
  return acc
}, {} as Record<string, Device>)
export const DEVICE_TOTAL = DEVICES.length
export const STATS = {
  total: DEVICES.length,
  online: DEVICES.filter((d) => d.status === '在线').length,
  fault: DEVICES.filter((d) => d.status === '故障').length,
  offline: DEVICES.filter((d) => d.status === '离线').length
}
export const ONLINE_RATE = ((STATS.online / STATS.total) * 100).toFixed(1)

// 每个分类的在线/故障/离线统计（重点设备 489路）
export const CATEGORY_STATS = VIDEO_CATEGORIES.map((c) => {
  const list = DEVICES.filter((d) => d.categoryKey === c.key)
  return {
    ...c,
    total: list.length,
    online: list.filter((d) => d.status === '在线').length,
    fault: list.filter((d) => d.status === '故障').length,
    offline: list.filter((d) => d.status === '离线').length
  }
})

export const BUILDING_STATS = BUILDINGS.map((b) => {
  const list = DEVICES.filter((d) => d.building === b.id)
  return {
    ...b,
    total: list.length,
    online: list.filter((d) => d.status === '在线').length,
    fault: list.filter((d) => d.status === '故障').length,
    offline: list.filter((d) => d.status === '离线').length
  }
})

export const CAMERA_DEVICES = DEVICES.filter((d) => d.categoryKey !== 'generic')

// 设备运行日志
export type DeviceLog = {
  id: string
  deviceCode: string
  deviceName: string
  deviceType: string
  version: string
  eventType: string
  changedStatus: string
  reportTime: string
  area: string
  detail: string
}
export const DEVICE_LOGS: DeviceLog[] = (() => {
  const logs: DeviceLog[] = []
  const sample = DEVICES.slice(0, 64)
  sample.forEach((d, i) => {
    const baseTime = new Date(2026, 11, 23, 14 - (i % 6), 20 - (i % 17), 10 + (i % 20))
    const fmt = (dt: Date) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}:${String(dt.getSeconds()).padStart(2, '0')}`
    if (d.status === '离线') {
      logs.push({ id: `L${i}-1`, deviceCode: d.code, deviceName: d.name, deviceType: d.type, version: d.firmware, eventType: '设备离线', changedStatus: '在线 → 离线', reportTime: fmt(baseTime), area: `${d.buildingName} ${d.floorLabel}`, detail: `心跳超时，设备 ${d.name} 离线` })
      logs.push({ id: `L${i}-2`, deviceCode: d.code, deviceName: d.name, deviceType: d.type, version: d.firmware, eventType: '心跳恢复', changedStatus: '离线 → 在线', reportTime: fmt(new Date(baseTime.getTime() - 3600 * 1000 * 5)), area: `${d.buildingName} ${d.floorLabel}`, detail: '设备网络短暂恢复后再次离线' })
    } else if (d.status === '故障') {
      logs.push({ id: `L${i}-1`, deviceCode: d.code, deviceName: d.name, deviceType: d.type, version: d.firmware, eventType: '视频信号丢失', changedStatus: '在线 → 故障', reportTime: fmt(baseTime), area: `${d.buildingName} ${d.floorLabel}`, detail: '镜头信号丢失，需现场检查' })
      logs.push({ id: `L${i}-2`, deviceCode: d.code, deviceName: d.name, deviceType: d.type, version: d.firmware, eventType: '设备上线', changedStatus: '离线 → 在线', reportTime: fmt(new Date(baseTime.getTime() - 3600 * 1000 * 8)), area: `${d.buildingName} ${d.floorLabel}`, detail: '设备启动完成并完成注册' })
    } else {
      logs.push({ id: `L${i}-1`, deviceCode: d.code, deviceName: d.name, deviceType: d.type, version: d.firmware, eventType: '心跳检测', changedStatus: '在线 → 在线', reportTime: fmt(baseTime), area: `${d.buildingName} ${d.floorLabel}`, detail: '设备运行正常，码流稳定' })
      if (i % 2 === 0) logs.push({ id: `L${i}-2`, deviceCode: d.code, deviceName: d.name, deviceType: d.type, version: d.firmware, eventType: '设备上线', changedStatus: '离线 → 在线', reportTime: fmt(new Date(baseTime.getTime() - 3600 * 1000 * 4)), area: `${d.buildingName} ${d.floorLabel}`, detail: '设备启动完成并完成注册' })
    }
  })
  return logs.sort((a, b) => (a.reportTime < b.reportTime ? 1 : -1))
})()

// ---------------- 重点区域与告警 ----------------
export type AlarmType = '高空抛物告警' | '越界告警' | '周界告警' | '消防通道堵塞' | '重点区域告警' | '三无人员告警'
export type AlarmLevel = '高级' | '中级' | '一般'
export type AlarmStatus = '待处理' | '已处理'
export const ALARM_TYPES: AlarmType[] = ['高空抛物告警', '越界告警', '周界告警', '消防通道堵塞', '重点区域告警', '三无人员告警']
export const ALARM_LEVELS: AlarmLevel[] = ['高级', '中级', '一般']

export type AlarmRecord = {
  id: string
  code: string
  deviceCode: string
  deviceName: string
  deviceStatus: DeviceStatus
  deviceType: string
  area: string
  type: AlarmType
  level: AlarmLevel
  status: AlarmStatus
  info: string
  time: string
  pushPerson: string
  owner: string
  dept: string
  pushWay: '短信推送' | '企业微信'
  readStatus: '未查阅' | '部分查阅' | '已查阅'
  receipt: '无需回执' | '未回执' | '已回执'
  receiptContent: string
  receiptTimeout: boolean
  receiptTime: string
  replyTo: string
  handler: string
  handleTime: string
  handleResult: string
  attachment: string
  needReceipt: boolean
  handleDeadline: string
  timeoutNotify: string
  captureScene: string
  keyAreaId?: string
  timeline: { time: string; text: string; tone: 'blue' | 'green' | 'amber' | 'red' }[]
}

export type KeyArea = {
  id: string
  name: string
  address: string
  area: string
  building: BuildingKey | 'PARK'
  floor: number
  buildingLabel: string
  creator: string
  createdAt: string
  coord: [number, number]
  cameras: Device[]
  alarmCount: number
}

const deviceByName = (name: string) => DEVICES.find((d) => d.name === name)

type AlarmSeed = {
  keyAreaId?: string
  deviceName?: string
  type: AlarmType
  level: AlarmLevel
  status: AlarmStatus
  time: string
  info?: string
  readStatus?: '未查阅' | '部分查阅' | '已查阅'
  receipt?: '无需回执' | '未回执' | '已回执'
  pushWay?: '短信推送' | '企业微信'
  handler?: string
  handleResult?: string
  owner?: string
  pushPerson?: string
  captureScene?: string
}

const alarmSeedsToday: AlarmSeed[] = [
  { deviceName: '东侧围墙-周界01', type: '周界告警', level: '高级', status: '待处理', time: '2026-12-23 14:22:31', info: '东侧围墙周界检测到人员翻越，持续 12 秒', readStatus: '未查阅', receipt: '无需回执', owner: '耿华', pushPerson: '耿华' },
  { deviceName: 'A栋-7F-货梯3通道', type: '越界告警', level: '中级', status: '待处理', time: '2026-12-23 14:05:12', info: '货梯厅禁入区域检测到人员越界停留', readStatus: '未查阅', receipt: '未回执', owner: '耿华', pushPerson: '耿华、王金波' },
  { deviceName: 'B栋屋顶-高空抛物02', type: '高空抛物告警', level: '一般', status: '待处理', time: '2026-12-23 13:48:02', info: 'B栋北侧外墙检测到高空抛物行为', readStatus: '部分查阅', receipt: '未回执', owner: '王金波', pushPerson: '王金波', captureScene: 'parkday' },
  { deviceName: 'A栋-9F-厕所门口', type: '三无人员告警', level: '中级', status: '待处理', time: '2026-12-23 13:20:45', info: '检测到未佩戴工牌人员进入受限楼层，请现场核实', readStatus: '已查阅', receipt: '无需回执', owner: '耿华', pushPerson: '耿华', captureScene: 'corridor' },
  { deviceName: 'D栋-1F-配电房-主控柜', type: '重点区域告警', level: '高级', status: '待处理', time: '2026-12-23 09:10:22', keyAreaId: 'K2', info: '重点区域「配电房」主控柜前检测到人员异常滞留', readStatus: '已查阅', receipt: '未回执', owner: '王金波', pushPerson: '王金波、耿华', captureScene: 'server' },
  { deviceName: 'A栋-9F-电梯厅', type: '越界告警', level: '中级', status: '已处理', time: '2026-12-23 12:56:18', info: '电梯厅入口检测到人员长时间徘徊，已现场劝离', readStatus: '已查阅', receipt: '已回执', handler: '耿华', handleResult: '现场核实为访客等待电梯，已引导至会客区', owner: '耿华', pushPerson: '耿华' },
  { deviceName: '地库B1-充电区-结构化抓拍01', type: '周界告警', level: '高级', status: '已处理', time: '2026-12-23 11:40:09', keyAreaId: 'K5', info: '地下车库充电区检测到非授权车辆驶入', readStatus: '已查阅', receipt: '已回执', handler: '李成维', handleResult: '已核实车辆为访客车辆，已登记放行并提醒充电区管理员', owner: '李成维', pushPerson: '李成维' },
  { deviceName: 'A栋-1F-迎宾大堂入口', type: '周界告警', level: '中级', status: '已处理', time: '2026-12-23 10:12:36', info: '大堂入口检测到尾随进入行为', readStatus: '已查阅', receipt: '已回执', handler: '耿华', handleResult: '已拦截并核实身份，系员工忘带工牌', owner: '耿华', pushPerson: '耿华', captureScene: 'lobby' },
  { deviceName: 'D栋-1F-危化品仓库-货架通道', type: '消防通道堵塞', level: '一般', status: '已处理', time: '2026-12-23 09:35:51', keyAreaId: 'K1', info: '危化品仓库货架通道被周转箱占用超过 5 分钟', readStatus: '已查阅', receipt: '已回执', handler: '王金波', handleResult: '现场已清理通道，重新摆放周转箱至暂存区', owner: '王金波', pushPerson: '王金波', captureScene: 'server' },
  { deviceName: 'D栋-4F-核心机房-冷通道', type: '重点区域告警', level: '一般', status: '已处理', time: '2026-12-23 08:42:10', keyAreaId: 'K4', info: '核心机房冷通道检测到非运维人员进入', readStatus: '已查阅', receipt: '无需回执', handler: '王金波', handleResult: '核实为网络运维人员，已补录进入登记', owner: '王金波', pushPerson: '王金波', captureScene: 'server' },
  { deviceName: 'D栋-2F-电池仓库-北通道', type: '越界告警', level: '中级', status: '已处理', time: '2026-12-23 08:15:27', keyAreaId: 'K3', info: '电池仓库北通道检测到越界进入', readStatus: '已查阅', receipt: '已回执', handler: '李成维', handleResult: '已核实为仓库盘点人员，佩戴临时工牌', owner: '李成维', pushPerson: '李成维', captureScene: 'corridor' },
  { deviceName: 'B栋-11F-屋顶篮球场-周界', type: '高空抛物告警', level: '一般', status: '已处理', time: '2026-12-23 07:50:04', keyAreaId: 'K6', info: '屋顶篮球场边缘检测到物品抛落风险', readStatus: '已查阅', receipt: '无需回执', handler: '李成维', handleResult: '现场核实为篮球滚落至围栏内，已处理并加固围栏', owner: '李成维', pushPerson: '李成维', captureScene: 'parkday' }
]

const alarmSeedsPast: AlarmSeed[] = [
  // K1 危化品仓库 补足 5 条（共 6）
  { deviceName: 'D栋-1F-危化品仓库-东门', type: '越界告警', level: '中级', status: '已处理', time: '2026-12-22 16:22:11', keyAreaId: 'K1', handler: '王金波', handleResult: '已核实为仓库管理员巡检，未发现异常', receipt: '已回执', captureScene: 'server', info: '危化品仓库东门检测到人员非授权进入' },
  { deviceName: 'D栋-1F-危化品仓库-西门', type: '重点区域告警', level: '高级', status: '已处理', time: '2026-12-21 10:08:42', keyAreaId: 'K1', handler: '王金波', handleResult: '已确认并加强危化品出入库登记', receipt: '已回执', captureScene: 'server', info: '重点区域危化品仓库西门检测到异常闯入' },
  { deviceName: 'D栋-1F-危化品仓库-称重区', type: '越界告警', level: '一般', status: '已处理', time: '2026-12-20 15:44:19', keyAreaId: 'K1', handler: '李成维', handleResult: '为称重作业人员越线，已现场提醒', receipt: '已回执', captureScene: 'server', info: '危化品仓库称重区检测到越界停留' },
  { deviceName: 'D栋-1F-易燃品储存柜', type: '重点区域告警', level: '中级', status: '已处理', time: '2026-12-19 09:32:05', keyAreaId: 'K1', handler: '王金波', handleResult: '已核实为消防检查，记录完整', receipt: '已回执', captureScene: 'server', info: '易燃品储存柜前检测到人员长时间停留' },
  { deviceName: 'D栋-1F-危化品仓库-出入口人脸', type: '三无人员告警', level: '高级', status: '已处理', time: '2026-12-18 14:19:33', keyAreaId: 'K1', handler: '王金波', handleResult: '已核实为外包送货人员，已完成临时登记', receipt: '已回执', captureScene: 'lobby', info: '危化品仓库入口人脸识别未匹配到授权人员' },
  // K2 配电房 补足 6 条（共 7）
  { deviceName: 'D栋-1F-配电房-高压柜', type: '重点区域告警', level: '高级', status: '已处理', time: '2026-12-22 11:42:18', keyAreaId: 'K2', handler: '王金波', handleResult: '已核实为供电局例检，全程旁站陪同', receipt: '已回执', captureScene: 'server', info: '配电房高压柜区域检测到人员进入' },
  { deviceName: 'D栋-1F-配电房-变压器区', type: '越界告警', level: '中级', status: '已处理', time: '2026-12-21 15:17:44', keyAreaId: 'K2', handler: '王金波', handleResult: '已补做安全交底，设置警戒线', receipt: '已回执', captureScene: 'server', info: '变压器区检测到人员越过安全黄线' },
  { deviceName: 'D栋-1F-配电房-值班室', type: '周界告警', level: '一般', status: '已处理', time: '2026-12-20 08:05:12', keyAreaId: 'K2', handler: '李成维', handleResult: '值班人员交接班，无异常', receipt: '已回执', captureScene: 'corridor', info: '配电房值班室门磁触发，记录出入' },
  { deviceName: 'D栋-1F-配电房-电缆夹层', type: '重点区域告警', level: '中级', status: '已处理', time: '2026-12-19 17:36:28', keyAreaId: 'K2', handler: '王金波', handleResult: '已核实为电缆巡检，已登记', receipt: '已回执', captureScene: 'server', info: '电缆夹层入口检测到人员进入' },
  { deviceName: 'D栋-1F-配电房-出入口', type: '三无人员告警', level: '中级', status: '已处理', time: '2026-12-18 13:58:02', keyAreaId: 'K2', handler: '王金波', handleResult: '已核实为新入职电工，补办门禁权限', receipt: '已回执', captureScene: 'lobby', info: '配电房出入口人脸比对未通过' },
  { deviceName: 'D栋-1F-配电房-主控柜', type: '重点区域告警', level: '高级', status: '已处理', time: '2026-12-17 10:26:40', keyAreaId: 'K2', handler: '王金波', handleResult: '已确认为例行维保，维保记录已归档', receipt: '已回执', captureScene: 'server', info: '主控柜前检测到人员异常滞留' },
  // K3 电池仓库 补足 2 条（共 3）
  { deviceName: 'D栋-2F-电池仓库-货架区', type: '重点区域告警', level: '中级', status: '已处理', time: '2026-12-21 14:22:36', keyAreaId: 'K3', handler: '李成维', handleResult: '为仓库盘点作业，已核对人员授权', receipt: '已回执', captureScene: 'server', info: '电池仓库货架区检测到人员进入' },
  { deviceName: 'D栋-2F-电池仓库-出入口', type: '越界告警', level: '一般', status: '已处理', time: '2026-12-19 10:48:15', keyAreaId: 'K3', handler: '李成维', handleResult: '为交班人员误入，已提醒并设置门禁权限', receipt: '已回执', captureScene: 'corridor', info: '电池仓库出入口检测到越界进入' },
  // K4 核心机房 补足 1 条（共 2）
  { deviceName: 'D栋-4F-核心机房-机柜区', type: '重点区域告警', level: '中级', status: '已处理', time: '2026-12-20 19:04:51', keyAreaId: 'K4', handler: '王金波', handleResult: '已核实为夜间割接作业，已按计划完成', receipt: '已回执', captureScene: 'server', info: '核心机房机柜区夜间检测到人员进入' },
  // K5 地下车库 补足 1 条（共 2）
  { deviceName: '地库B1-充电区-充电桩通道', type: '越界告警', level: '中级', status: '已处理', time: '2026-12-22 09:16:07', keyAreaId: 'K5', handler: '李成维', handleResult: '为车主误入充电管控区，已劝离', receipt: '已回执', captureScene: 'night', info: '地下车库充电区通道检测到人员越界' },
  // K6 屋顶篮球场 补足 1 条（共 2）
  { deviceName: 'B栋-11F-屋顶篮球场-全景', type: '周界告警', level: '一般', status: '已处理', time: '2026-12-20 17:28:44', keyAreaId: 'K6', handler: '李成维', handleResult: '已核实为员工休息时间活动，提醒注意安全', receipt: '已回执', captureScene: 'parkday', info: '屋顶篮球场边缘非开放时段检测到人员' },
  // 其他非重点区域告警（补充列表与今日口径外数据）
  { deviceName: 'B栋-3F-多功能厅', type: '三无人员告警', level: '一般', status: '已处理', time: '2026-12-22 14:12:20', handler: '耿华', handleResult: '已核实为活动搭建人员，已发放临时证件', receipt: '已回执', captureScene: 'lobby', info: '多功能厅检测到无授权人员进入' },
  { deviceName: 'C栋-12F-电梯厅', type: '越界告警', level: '中级', status: '已处理', time: '2026-12-22 13:05:40', handler: '李成维', handleResult: '已核实为住户访客误入，已指引离开', readStatus: '已查阅', receipt: '已回执', captureScene: 'corridor', info: '人才公寓 12F 电梯厅检测到人员越界' },
  { deviceName: 'C栋-8F-客房走廊', type: '三无人员告警', level: '一般', status: '已处理', time: '2026-12-21 22:31:18', handler: '李成维', handleResult: '核实为住户访客，已指导前往前台登记', receipt: '已回执', captureScene: 'suite', info: '客房走廊检测到未登记访客' },
  { deviceName: '园区中庭-高空抛物01', type: '高空抛物告警', level: '中级', status: '已处理', time: '2026-12-21 12:22:03', handler: '王金波', handleResult: '已找到抛物点并完成安全提示', receipt: '已回执', captureScene: 'atrium', info: '园区中庭检测到高空抛物，物品落于绿化带' },
  { deviceName: '主干道路-结构化抓拍01', type: '周界告警', level: '一般', status: '已处理', time: '2026-12-20 11:17:56', handler: '耿华', handleResult: '已通知车主挪车，恢复道路通行', receipt: '已回执', captureScene: 'parkday', info: '主干道路结构化抓拍检测到车辆违停' },
  { deviceName: '北门-人脸识别机01', type: '三无人员告警', level: '中级', status: '已处理', time: '2026-12-19 18:42:33', handler: '耿华', handleResult: '已引导至前台登记，确认为供应商访客', receipt: '已回执', captureScene: 'parkday', info: '北门人脸识别未匹配到授权人员' },
  { deviceName: 'A栋-3F-指挥中心东门', type: '周界告警', level: '中级', status: '已处理', time: '2026-12-19 07:58:14', handler: '耿华', handleResult: '为员工提前进入办公区，已核实身份', receipt: '已回执', captureScene: 'corridor', info: '指挥中心东门非授权时间段检测到人员进入' }
]

const buildAlarms = (): AlarmRecord[] => {
  const all: AlarmRecord[] = []
  const seeds: AlarmSeed[] = [{ ...alarmSeedsToday[0], time: '2026-12-23 14:22:31' }]
  // 为避免重复，直接拼接今日 + 往期 seed 列表
  const merged = [...alarmSeedsToday, ...alarmSeedsPast]
  void seeds
  let seq = 1
  merged.forEach((s, idx) => {
    const dev = s.deviceName ? deviceByName(s.deviceName) : undefined
    const fallback = CAMERA_DEVICES[idx % CAMERA_DEVICES.length]
    const d = dev || fallback
    const id = String(2134372140035047400 + seq)
    const codePrefix: Record<AlarmType, string> = {
      高空抛物告警: 'gcpl',
      越界告警: 'yj',
      周界告警: 'zj',
      消防通道堵塞: 'xf',
      重点区域告警: 'zdqy',
      三无人员告警: 'swry'
    }
    const code = `${codePrefix[s.type]}${d.code.replace(/\$/g, '').slice(0, 14)}${String(seq).padStart(3, '0')}`
    const status = s.status
    const readStatus = s.readStatus || (status === '已处理' ? '已查阅' : '未查阅')
    const receipt = s.receipt || (status === '已处理' ? '已回执' : '无需回执')
    const owner = s.owner || (['重点区域告警', '消防通道堵塞'].includes(s.type) ? '王金波' : '耿华')
    const pushPerson = s.pushPerson || owner
    const handler = s.handler || (status === '已处理' ? owner : '')
    const handleResult = s.handleResult || (status === '已处理' ? '已核实并完成处置，现场恢复正常' : '')
    const needReceipt = receipt !== '无需回执'
    // 处置时间线
    const [datePart, timePart] = s.time.split(' ')
    const addMin = (t: string, minutes: number) => {
      const [hh, mm, ss] = t.split(':').map(Number)
      const total = hh * 3600 + mm * 60 + ss + minutes * 60
      const h2 = Math.floor(total / 3600) % 24
      const m2 = Math.floor((total % 3600) / 60)
      const s2 = total % 60
      return `${String(h2).padStart(2, '0')}:${String(m2).padStart(2, '0')}:${String(s2).padStart(2, '0')}`
    }
    const timeline: AlarmRecord['timeline'] = [
      { time: `${datePart} ${timePart}`, text: `触发告警，推送至${s.pushWay || '企业微信'}${pushPerson ? `（${pushPerson}）` : ''}`, tone: 'red' }
    ]
    if (readStatus !== '未查阅') timeline.push({ time: `${datePart} ${addMin(timePart, 1)}`, text: `${pushPerson.split('、')[0]} 已查阅告警消息`, tone: 'blue' })
    if (receipt === '已回执') timeline.push({ time: `${datePart} ${addMin(timePart, 8)}`, text: `${handler || owner} 提交处理回执：${handleResult}`, tone: 'green' })
    else if (status === '已处理' && !needReceipt) timeline.push({ time: `${datePart} ${addMin(timePart, 6)}`, text: `${handler || owner} 已现场处理：${handleResult}`, tone: 'green' })
    const captureScene = s.captureScene || pickScene(d.name, d.categoryKey, d.building)
    const info = s.info || `设备名称【${d.name}】于${s.time}，触发预警！【当前：报警状态为报警产生】`
    const record: AlarmRecord = {
      id,
      code,
      deviceCode: d.code,
      deviceName: d.name,
      deviceStatus: d.status,
      deviceType: d.type,
      area: `${d.buildingName} ${d.floorLabel}`,
      type: s.type,
      level: s.level,
      status,
      info,
      time: s.time,
      pushPerson,
      owner,
      dept: '安全部门',
      pushWay: idx % 4 === 0 ? '短信推送' : '企业微信',
      readStatus,
      receipt,
      receiptContent: receipt === '已回执' ? handleResult : '',
      receiptTimeout: false,
      receiptTime: receipt === '已回执' ? `${datePart} ${addMin(timePart, 9)}` : '',
      replyTo: receipt === '已回执' ? (handler || owner) : '',
      handler,
      handleTime: status === '已处理' ? `${datePart} ${addMin(timePart, 7)}` : '',
      handleResult,
      attachment: receipt === '已回执' ? '现场照片 1 张' : '',
      needReceipt,
      handleDeadline: `${datePart} ${addMin(timePart, 30)}`,
      timeoutNotify: owner,
      captureScene,
      keyAreaId: s.keyAreaId,
      timeline
    }
    all.push(record)
    seq++
  })
  // 处理“待处理但未回执”的今日告警：保持今日 12 条，其中 待处理 5、已处理 7；待回执 3、未查阅 2
  return all.sort((a, b) => (a.time < b.time ? 1 : -1))
}

export const ALARMS: AlarmRecord[] = buildAlarms()
export const TODAY_ALARMS = ALARMS.filter((a) => a.time.startsWith(TODAY))

export const KEY_AREAS: KeyArea[] = KEY_AREA_BASE.map((ka) => {
  const cameras = DEVICES.filter((d) => d.keyAreaId === ka.id)
  const alarmCount = ALARMS.filter((a) => a.keyAreaId === ka.id).length
  return {
    id: ka.id,
    name: ka.name,
    address: ka.address,
    area: ka.area,
    building: ka.building,
    floor: ka.floor,
    buildingLabel: ka.buildingLabel,
    creator: ka.creator,
    createdAt: ka.createdAt,
    coord: ka.coord,
    cameras,
    alarmCount
  }
})
export const KEY_AREA_TOTAL_CAMERAS = KEY_AREAS.reduce((n, k) => n + k.cameras.length, 0)
export const KEY_AREA_TOTAL_ALARMS = KEY_AREAS.reduce((n, k) => n + k.alarmCount, 0)
export const KEY_AREA_COUNT = KEY_AREAS.length

export const TODAY_ALARM_STATS = {
  total: TODAY_ALARMS.length,
  pending: TODAY_ALARMS.filter((a) => a.status === '待处理').length,
  handled: TODAY_ALARMS.filter((a) => a.status === '已处理').length,
  waitReceipt: ALARMS.filter((a) => a.receipt === '未回执' && a.status === '待处理').length,
  unread: TODAY_ALARMS.filter((a) => a.readStatus === '未查阅').length
}

/** 首页六类告警分布：按需规6类 + 无数据补0 */
export const ALARM_TYPE_STATS = ALARM_TYPES.map((t) => ({
  type: t,
  today: TODAY_ALARMS.filter((a) => a.type === t).length,
  pending: TODAY_ALARMS.filter((a) => a.type === t && a.status === '待处理').length,
  handled: TODAY_ALARMS.filter((a) => a.type === t && a.status === '已处理').length
}))

// ---------------- 人 / 车辆轨迹 ----------------
export type Person = {
  id: string
  empNo: string
  name: string
  dept: string
  post: string
  empType: '正式' | '派遣' | '访客' | '外包'
  status: '在职' | '预警' | '离职'
  kind: '员工' | '访客' | '黑名单'
  phone: string
  idNo?: string
}

export const PERSONS: Person[] = [
  { id: 'p1', empNo: 'E100238', name: '田中文', dept: '制造一部', post: '线长', empType: '正式', status: '在职', kind: '员工', phone: '138****2201' },
  { id: 'p2', empNo: 'E100241', name: '李慧', dept: '制造一部', post: '操作工', empType: '派遣', status: '在职', kind: '员工', phone: '139****4820' },
  { id: 'p3', empNo: 'E100503', name: '王强', dept: '设备部', post: '维修技师', empType: '正式', status: '预警', kind: '员工', phone: '136****7719' },
  { id: 'p4', empNo: 'E100612', name: '赵敏', dept: '品质部', post: '质检员', empType: '正式', status: '在职', kind: '员工', phone: '137****0935' },
  { id: 'p5', empNo: 'E100725', name: '陈磊', dept: '研发中心', post: '测试工程师', empType: '正式', status: '在职', kind: '员工', phone: '135****6290' },
  { id: 'p6', empNo: 'G250220202', name: '蒙文宝', dept: '安全中心', post: '安全管理员', empType: '正式', status: '在职', kind: '员工', phone: '186****7639' },
  { id: 'v1', empNo: 'V20261201', name: '刘洋', dept: '访客', post: '供应商', empType: '访客', status: '在职', kind: '访客', phone: '150****3382', idNo: '4412**********182X' },
  { id: 'v2', empNo: 'V20261202', name: '孙倩', dept: '访客', post: '面试人员', empType: '访客', status: '在职', kind: '访客', phone: '151****9921', idNo: '4201**********0416' },
  { id: 'b1', empNo: 'BL202601', name: '周某某', dept: '黑名单库', post: '-', empType: '访客', status: '预警', kind: '黑名单', phone: '170****0001', idNo: '4301**********7712' }
]

export type Vehicle = {
  id: string
  plate: string
  ownerName: string
  ownerNo: string
  ownerType: '员工' | '访客' | '黑名单'
  dept: string
  empType: '正式' | '派遣' | '访客'
  kind: '员工车' | '访客车' | '黑名单车'
}

export const VEHICLES: Vehicle[] = [
  { id: 'c1', plate: '粤B·D8F219', ownerName: '田中文', ownerNo: 'E100238', ownerType: '员工', dept: '制造一部', empType: '正式', kind: '员工车' },
  { id: 'c2', plate: '粤B·9K521', ownerName: '李慧', ownerNo: 'E100241', ownerType: '员工', dept: '制造一部', empType: '派遣', kind: '员工车' },
  { id: 'c3', plate: '粤B·A6T308', ownerName: '王强', ownerNo: 'E100503', ownerType: '员工', dept: '设备部', empType: '正式', kind: '员工车' },
  { id: 'c4', plate: '粤B·F2M871', ownerName: '蒙文宝', ownerNo: 'G250220202', ownerType: '员工', dept: '安全中心', empType: '正式', kind: '员工车' },
  { id: 'c5', plate: '粤B·X7Q450', ownerName: '刘洋', ownerNo: 'V20261201', ownerType: '访客', dept: '访客', empType: '访客', kind: '访客车' },
  { id: 'c6', plate: '粤B·H1P666', ownerName: '周某某', ownerNo: 'BL202601', ownerType: '黑名单', dept: '黑名单库', empType: '访客', kind: '黑名单车' }
]

export type TrackNode = {
  time: string
  date: string
  point: string
  device: string
  source: '人脸' | '门禁' | '刷卡' | '道闸' | '车牌识别'
  method: string
  scene: string
  x: number
  y: number
}

export type TrackPath = { nodes: TrackNode[] }

const personTrackMap: Record<string, TrackNode[]> = {
  E100238: [
    { time: '09:02', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍', scene: 'parkday', x: 12, y: 64 },
    { time: '09:06', date: TODAY, point: 'A栋 1F 大厅', device: 'A栋-1F-迎宾大堂门禁', source: '门禁', method: '门禁刷卡', scene: 'lobby', x: 31, y: 55 },
    { time: '09:18', date: TODAY, point: 'A栋 9F 厕所门口', device: 'A栋-9F-厕所门口', source: '人脸', method: '人脸抓拍', scene: 'corridor', x: 47, y: 38 },
    { time: '10:35', date: TODAY, point: 'B栋 1F 食堂', device: 'B栋-1F-食堂刷卡机', source: '刷卡', method: '食堂消费刷卡', scene: 'cafe', x: 55, y: 67 },
    { time: '11:48', date: TODAY, point: 'A栋 9F 电梯厅', device: 'A栋-9F-电梯厅', source: '人脸', method: '人脸抓拍', scene: 'lobby', x: 43, y: 31 },
    { time: '14:20', date: TODAY, point: 'B栋 1F 咖啡厅', device: 'B栋-1F-咖啡厅', source: '人脸', method: '人脸抓拍', scene: 'cafe', x: 58, y: 62 },
    { time: '18:05', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍', scene: 'parkday', x: 12, y: 64 }
  ],
  E100241: [
    { time: '08:48', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍', scene: 'parkday', x: 12, y: 64 },
    { time: '09:10', date: TODAY, point: 'B栋 1F 咖啡厅', device: 'B栋-1F-咖啡厅', source: '人脸', method: '人脸抓拍', scene: 'cafe', x: 58, y: 62 },
    { time: '11:35', date: TODAY, point: 'A栋 9F 电梯厅', device: 'A栋-9F-电梯厅', source: '人脸', method: '人脸抓拍', scene: 'lobby', x: 43, y: 31 },
    { time: '17:40', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍', scene: 'parkday', x: 12, y: 64 }
  ],
  E100503: [
    { time: '09:15', date: TODAY, point: 'D栋 1F 配电房', device: 'D栋-1F-配电房-出入口', source: '门禁', method: '门禁刷卡', scene: 'server', x: 24, y: 72 },
    { time: '10:40', date: TODAY, point: 'D栋 4F 核心机房', device: 'D栋-4F-核心机房-冷通道', source: '人脸', method: '人脸抓拍', scene: 'server', x: 27, y: 42 },
    { time: '11:20', date: TODAY, point: 'D栋 1F 危化品仓库', device: 'D栋-1F-危化品仓库-东门', source: '人脸', method: '人脸抓拍', scene: 'corridor', x: 36, y: 76 }
  ],
  E100612: [
    { time: '09:30', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍', scene: 'parkday', x: 12, y: 64 },
    { time: '10:05', date: TODAY, point: 'A栋 9F 厕所门口', device: 'A栋-9F-厕所门口', source: '人脸', method: '人脸抓拍', scene: 'corridor', x: 47, y: 38 },
    { time: '11:10', date: TODAY, point: 'B栋 1F 食堂', device: 'B栋-1F-食堂刷卡机', source: '刷卡', method: '食堂消费刷卡', scene: 'cafe', x: 55, y: 67 }
  ],
  E100725: [
    { time: '09:05', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍', scene: 'parkday', x: 12, y: 64 },
    { time: '09:22', date: TODAY, point: 'D栋 2F 电池仓库', device: 'D栋-2F-电池仓库-北通道', source: '人脸', method: '人脸抓拍', scene: 'corridor', x: 26, y: 58 },
    { time: '10:48', date: TODAY, point: 'D栋 4F 计算机房', device: 'D栋-4F-核心机房-冷通道', source: '门禁', method: '门禁刷卡', scene: 'server', x: 27, y: 42 },
    { time: '12:05', date: TODAY, point: 'B栋 1F 咖啡厅', device: 'B栋-1F-咖啡厅', source: '人脸', method: '人脸抓拍', scene: 'cafe', x: 58, y: 62 }
  ],
  G250220202: [
    { time: '09:42', date: TODAY, point: 'A栋 1F 大厅', device: 'A栋-1F-迎宾大堂入口', source: '人脸', method: '人脸抓拍', scene: 'lobby', x: 31, y: 55 },
    { time: '11:15', date: TODAY, point: 'D栋 1F 配电房', device: 'D栋-1F-配电房-出入口', source: '门禁', method: '门禁刷卡', scene: 'server', x: 24, y: 72 }
  ],
  V20261201: [
    { time: '10:02', date: TODAY, point: '北门', device: '北门-人脸识别机01', source: '人脸', method: '访客登记', scene: 'parkday', x: 18, y: 22 },
    { time: '10:25', date: TODAY, point: 'A栋 1F 大厅', device: 'A栋-1F-迎宾大堂入口', source: '门禁', method: '访客二维码', scene: 'lobby', x: 31, y: 55 }
  ],
  BL202601: [
    { time: '13:10', date: TODAY, point: '东侧围墙', device: '东侧围墙-周界01', source: '人脸', method: '周界人脸抓拍（黑名单命中）', scene: 'parkday', x: 76, y: 48 },
    { time: '13:16', date: TODAY, point: 'B栋 1F 咖啡厅', device: 'B栋-1F-咖啡厅', source: '人脸', method: '人脸抓拍（黑名单命中）', scene: 'cafe', x: 58, y: 62 },
    { time: '13:28', date: TODAY, point: '园区东门', device: '园区东门-人脸识别机01', source: '人脸', method: '人脸抓拍（黑名单命中）', scene: 'parkday', x: 12, y: 64 }
  ]
}

const vehicleTrackMap: Record<string, TrackNode[]> = {
  '粤B·D8F219': [
    { time: '08:55', date: TODAY, point: '园区东门道闸', device: '东门-车牌识别道闸01', source: '道闸', method: '车牌识别', scene: 'parkday', x: 12, y: 64 },
    { time: '09:02', date: TODAY, point: '地下车库入口', device: '地下车库-入口道闸抓拍', source: '车牌识别', method: '车牌识别', scene: 'night', x: 38, y: 82 },
    { time: '09:04', date: TODAY, point: '地下车库 B1', device: '地库B1-反向寻车01', source: '车牌识别', method: '寻车抓拍', scene: 'night', x: 52, y: 86 },
    { time: '17:58', date: TODAY, point: '地下车库出口', device: '地下车库-出口道闸抓拍', source: '道闸', method: '车牌识别', scene: 'night', x: 44, y: 80 },
    { time: '18:05', date: TODAY, point: '园区东门道闸', device: '东门-车牌识别道闸01', source: '道闸', method: '车牌识别', scene: 'parkday', x: 12, y: 64 }
  ],
  '粤B·9K521': [
    { time: '08:50', date: TODAY, point: '园区北门道闸', device: '北门-车牌识别道闸02', source: '道闸', method: '车牌识别', scene: 'parkday', x: 18, y: 22 },
    { time: '08:58', date: TODAY, point: '地下车库入口', device: '地下车库-入口道闸抓拍', source: '车牌识别', method: '车牌识别', scene: 'night', x: 38, y: 82 },
    { time: '17:45', date: TODAY, point: '园区北门道闸', device: '北门-车牌识别道闸02', source: '道闸', method: '车牌识别', scene: 'parkday', x: 18, y: 22 }
  ],
  '粤B·A6T308': [
    { time: '09:12', date: TODAY, point: '园区东门道闸', device: '东门-车牌识别道闸01', source: '道闸', method: '车牌识别', scene: 'parkday', x: 12, y: 64 },
    { time: '09:18', date: TODAY, point: 'D栋西侧访客泊位', device: '主干道路-结构化抓拍01', source: '车牌识别', method: '结构化抓拍', scene: 'parkday', x: 62, y: 34 }
  ],
  '粤B·F2M871': [
    { time: '09:38', date: TODAY, point: '园区东门道闸', device: '东门-车牌识别道闸01', source: '道闸', method: '车牌识别', scene: 'parkday', x: 12, y: 64 },
    { time: '09:45', date: TODAY, point: '地下车库 B1', device: '地库B1-反向寻车01', source: '车牌识别', method: '寻车抓拍', scene: 'night', x: 52, y: 86 }
  ],
  '粤B·X7Q450': [
    { time: '10:00', date: TODAY, point: '园区东门道闸', device: '东门-车牌识别道闸01', source: '道闸', method: '访客预约放行', scene: 'parkday', x: 12, y: 64 },
    { time: '10:08', date: TODAY, point: 'D栋西侧访客泊位', device: '主干道路-结构化抓拍01', source: '车牌识别', method: '结构化抓拍', scene: 'parkday', x: 62, y: 34 }
  ],
  '粤B·H1P666': [
    { time: '13:20', date: TODAY, point: '东侧围墙通道', device: '东侧围墙-周界01', source: '车牌识别', method: '黑名单车辆命中', scene: 'parkday', x: 76, y: 48 },
    { time: '13:35', date: TODAY, point: '园区东门道闸', device: '东门-车牌识别道闸01', source: '道闸', method: '黑名单拦截', scene: 'parkday', x: 12, y: 64 }
  ]
}

export const getPersonTrack = (empNo: string, date: string, startTime: string, endTime: string, allDay: boolean): TrackNode[] => {
  const all = personTrackMap[empNo] || []
  return all.filter((n) => {
    if (n.date !== date) return false
    if (allDay) return true
    return n.time >= startTime && n.time <= endTime
  })
}

export const getVehicleTrack = (plate: string, date: string, startTime: string, endTime: string, allDay: boolean): TrackNode[] => {
  const all = vehicleTrackMap[plate] || []
  return all.filter((n) => {
    if (n.date !== date) return false
    if (allDay) return true
    return n.time >= startTime && n.time <= endTime
  })
}

// ---------------- 视频监控：区域/分类/重点区域/告警抓拍 ----------------
export type VideoRegion = { id: string; name: string; children?: string[] }

export const REGION_TREE: VideoRegion[] = BUILDINGS.map((b) => ({
  id: b.id,
  name: b.id === 'OUT' ? '园区/公共区域' : `${b.id}栋·${b.title}`,
  children: Array.from({ length: b.floors }, (_, i) => `${i + 1}F`)
}))

export const VIDEO_CATEGORY_FILTERS = VIDEO_CATEGORIES.map((c) => ({ key: c.key, label: c.short, full: c.label }))

/** 越界告警抓拍（取自告警数据中带抓拍的记录） */
export const CAPTURE_ALARMS = ALARMS.filter((a) => a.type === '越界告警' || a.type === '周界告警' || a.type === '高空抛物告警').slice(0, 8)

/** 重点区域所属区域选项（统一空间树口径） */
export type AreaOption = { label: string; building: BuildingKey | 'PARK'; floor: number; buildingLabel: string }
export const buildAreaOptions = (): AreaOption[] => [
  { label: 'D栋 / 1F', building: 'D', floor: 1, buildingLabel: 'D栋' },
  { label: 'D栋 / 2F', building: 'D', floor: 2, buildingLabel: 'D栋' },
  { label: 'D栋 / 4F', building: 'D', floor: 4, buildingLabel: 'D栋' },
  { label: 'D栋 / 9F', building: 'D', floor: 9, buildingLabel: 'D栋' },
  { label: 'B栋 / 11F', building: 'B', floor: 11, buildingLabel: 'B栋' },
  { label: 'B栋 / 1F', building: 'B', floor: 1, buildingLabel: 'B栋' },
  { label: 'A栋 / 1F', building: 'A', floor: 1, buildingLabel: 'A栋' },
  { label: 'A栋 / 3F', building: 'A', floor: 3, buildingLabel: 'A栋' },
  { label: 'C栋 / 1F', building: 'C', floor: 1, buildingLabel: 'C栋' },
  { label: '公共区域 / 地下停车场', building: 'OUT', floor: 1, buildingLabel: '公共区域' }
]
