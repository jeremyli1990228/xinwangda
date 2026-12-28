/* 园区 3D 设备打点数据：园区外围 / 每栋楼 / 每层均可配置点位，点位在园区总览以绿色图钉呈现 */
import {
  BUILDING_MAP,
  DEVICES,
  VIDEO_CATEGORIES,
  VIDEO_CATEGORY_MAP,
  type BuildingKey,
  type Device,
  type DeviceStatus
} from './securityData'

export type MarkerScope = 'outdoor' | 'A' | 'B' | 'C' | 'D'

export type PointMarker = {
  id: string
  name: string
  scope: MarkerScope
  floor: number
  /** 平面图相对坐标（0-100） */
  px: number
  py: number
  /** 设备类型（取 8 类视频监控简称） */
  type: string
  status: DeviceStatus
  /** 绑定「设备管理」台账设备，用于点击图钉直接调取实时监控 */
  deviceName?: string
  deviceCode?: string
}

/** 取设备台账对应的监控分类简称 */
export const deviceTypeShort = (d: Device): string => VIDEO_CATEGORY_MAP[d.categoryKey]?.short || d.type || '其他安防设备'

export const MARKER_SCOPES: { key: MarkerScope; label: string; short: string }[] = [
  { key: 'outdoor', label: '园区外围', short: '外围' },
  { key: 'A', label: 'A栋 总部大厦', short: 'A栋' },
  { key: 'B', label: 'B栋 创新中心', short: 'B栋' },
  { key: 'C', label: 'C栋 人才公寓', short: 'C栋' },
  { key: 'D', label: 'D栋 研发中心', short: 'D栋' }
]

export const MARKER_TYPE_OPTIONS = [...VIDEO_CATEGORIES.map((c) => c.short), '其他安防设备']

const buildMarker = (
  id: string,
  deviceName: string,
  scope: MarkerScope,
  floor: number,
  px: number,
  py: number
): PointMarker => {
  const d = DEVICES.find((x) => x.name === deviceName)
  const short = d ? VIDEO_CATEGORY_MAP[d.categoryKey]?.short || '其他安防设备' : '其他安防设备'
  return {
    id,
    name: d?.name || deviceName,
    scope,
    floor,
    px,
    py,
    type: short,
    status: d?.status || '在线',
    deviceName: d?.name,
    deviceCode: d?.code
  }
}

/** 默认点位：园区外围 8 个周界/出入口点位 + 四栋楼各楼层典型点位 9 个 */
export const DEFAULT_MARKERS: PointMarker[] = [
  // —— 园区外围 ——
  buildMarker('PM-01', '东侧围墙-周界01', 'outdoor', 1, 92, 50),
  buildMarker('PM-02', '北侧围墙-周界02', 'outdoor', 1, 50, 8),
  buildMarker('PM-03', '北门-人脸识别机01', 'outdoor', 1, 32, 6),
  buildMarker('PM-04', '园区中庭-高空抛物01', 'outdoor', 1, 50, 52),
  buildMarker('PM-05', 'B栋屋顶-高空抛物02', 'outdoor', 1, 68, 30),
  buildMarker('PM-06', '地下车库-入口道闸抓拍', 'outdoor', 1, 70, 78),
  buildMarker('PM-07', '主干道路-结构化抓拍01', 'outdoor', 1, 44, 82),
  buildMarker('PM-08', '地库B1-反向寻车01', 'outdoor', 1, 60, 90),
  // —— A栋 ——
  buildMarker('PM-09', 'A栋-1F-迎宾大堂入口', 'A', 1, 50, 52),
  buildMarker('PM-10', 'A栋-9F-电梯厅', 'A', 9, 50, 48),
  // —— B栋 ——
  buildMarker('PM-11', 'B栋-1F-咖啡厅', 'B', 1, 50, 52),
  buildMarker('PM-12', 'B栋-11F-屋顶篮球场-周界', 'B', 11, 50, 50),
  // —— C栋 ——
  buildMarker('PM-13', 'C栋-1F-公寓大堂', 'C', 1, 50, 54),
  buildMarker('PM-14', 'C栋-8F-客房走廊', 'C', 8, 50, 46),
  // —— D栋 ——
  buildMarker('PM-15', 'D栋-1F-配电房-主控柜', 'D', 1, 40, 52),
  buildMarker('PM-16', 'D栋-1F-危化品仓库-东门', 'D', 1, 60, 56),
  buildMarker('PM-17', 'D栋-2F-电池仓库-北通道', 'D', 2, 52, 44),
  buildMarker('PM-18', 'D栋-4F-核心机房-冷通道', 'D', 4, 50, 50)
]

const STORAGE_KEY = 'sx3d-park-markers-v1'

export function loadMarkers(): PointMarker[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_MARKERS.map((m) => ({ ...m }))
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return DEFAULT_MARKERS.map((m) => ({ ...m }))
    return parsed
      .filter(
        (m) =>
          m &&
          typeof m.name === 'string' &&
          MARKER_SCOPES.some((s) => s.key === m.scope) &&
          (typeof m.deviceCode === 'string' || typeof m.deviceName === 'string')
      )
      .map((m, i) => ({
        id: String(m.id || `PM-U${i}`),
        name: String(m.name),
        scope: m.scope as MarkerScope,
        floor: Math.max(1, Number(m.floor) || 1),
        px: Math.min(100, Math.max(0, Number(m.px) || 0)),
        py: Math.min(100, Math.max(0, Number(m.py) || 0)),
        type: String(m.type || '其他安防设备'),
        status: (['在线', '故障', '离线'].includes(m.status) ? m.status : '在线') as DeviceStatus,
        deviceName: typeof m.deviceName === 'string' ? m.deviceName : undefined,
        deviceCode: typeof m.deviceCode === 'string' ? m.deviceCode : undefined
      }))
  } catch {
    return DEFAULT_MARKERS.map((m) => ({ ...m }))
  }
}

export function persistMarkers(list: PointMarker[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    /* ignore quota / privacy mode */
  }
}

/** 将点位转换为可播放的监控设备：优先复用台账真实设备，新增点位则生成临时设备 */
export function markerToDevice(m: PointMarker): Device {
  if (m.deviceCode) {
    const real = DEVICES.find((d) => d.code === m.deviceCode)
    if (real) return real
  }
  if (m.deviceName) {
    const real = DEVICES.find((d) => d.name === m.deviceName)
    if (real) return real
  }
  const building: BuildingKey = m.scope === 'outdoor' ? 'OUT' : m.scope
  const info = BUILDING_MAP[building]
  const scene =
    m.type === '人脸识别'
      ? 'lobby'
      : m.type === '结构化抓拍' || m.type === '周界/越界'
        ? 'parkday'
        : m.type === '高空抛物'
          ? 'atrium'
          : m.type === '数字电梯'
            ? 'lobby'
            : m.scope === 'outdoor'
              ? 'parkday'
              : 'corridor'
  return {
    id: -1,
    code: `MARK-${m.id}`,
    name: m.name,
    categoryKey: 'generic',
    category: m.type,
    type: m.type,
    model: 'DH-IPC-HFW3441M',
    status: m.status,
    building,
    buildingName: info.title,
    floor: m.floor,
    floorLabel: m.scope === 'outdoor' ? '园区外围' : `${m.floor}F`,
    area: m.scope === 'outdoor' ? '园区外围' : `${info.title} ${m.floor}F（打点点位）`,
    tags: [],
    ptz: m.type === '红外枪机' || m.type === '周界/越界' || m.type === '结构化抓拍',
    firmware: 'V3.2.0',
    startDate: '2026-01-15',
    scene,
    lastOnline: '2026-12-23 14:20:31'
  }
}
