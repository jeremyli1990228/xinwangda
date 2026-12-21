import hongshaorou from '../../assets/dishes/hongshaorou.jpg'
import gongbaojiding from '../../assets/dishes/gongbaojiding.jpg'
import tudouchaoroupian from '../../assets/dishes/tudouchaoroupian.jpg'
import zhacairousi from '../../assets/dishes/zhacairousi.jpg'
import xiaochaoji from '../../assets/dishes/xiaochaoji.jpg'
import ganshaoyu from '../../assets/dishes/ganshaoyu.jpg'
import lucai from '../../assets/dishes/lucai.jpg'
import hongshaoshizitou from '../../assets/dishes/hongshaoshizitou.jpg'
import suancairoumohefen from '../../assets/dishes/suancairoumohefen.jpg'
import gaijiaofan from '../../assets/dishes/gaijiaofan.jpg'
import chaocai from '../../assets/dishes/chaocai.jpg'

export type SpiceLevel = '不辣' | '微辣' | '中辣' | '特辣'

export const SPICE_LEVELS: SpiceLevel[] = ['不辣', '微辣', '中辣', '特辣']

/** 按菜品名称检索并整理的真实菜品图片（公开网络图库，按菜名匹配） */
const IMAGE_BY_NAME: Record<string, string> = {
  红烧肉: hongshaorou,
  宫保鸡丁: gongbaojiding,
  宫保鸡丁11: gongbaojiding,
  土豆炒肉片: tudouchaoroupian,
  榨菜肉丝: zhacairousi,
  小炒鸡: xiaochaoji,
  干烧鱼: ganshaoyu,
  卤菜: lucai,
  红烧狮子头: hongshaoshizitou,
  酸菜肉沫河粉: suancairoumohefen,
  '12345': gaijiaofan,
  huaghhh: chaocai
}

const SPICE_BY_NAME: Record<string, SpiceLevel> = {
  红烧肉: '不辣',
  宫保鸡丁: '微辣',
  宫保鸡丁11: '微辣',
  土豆炒肉片: '不辣',
  榨菜肉丝: '微辣',
  小炒鸡: '中辣',
  干烧鱼: '微辣',
  卤菜: '不辣',
  红烧狮子头: '不辣',
  酸菜肉沫河粉: '微辣',
  '12345': '中辣',
  huaghhh: '微辣'
}

const spiceStoreKey = 'sw_custom_dish_spice'
const imgStoreKey = 'sw_custom_dish_img'
const fallbackImage = chaocai

function readStore(key: string): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') as Record<string, string>
  } catch {
    return {}
  }
}

function writeStore(key: string, data: Record<string, string>) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    /* 忽略本地存储不可用 */
  }
}

/** 记录新增菜谱的辣度标识，供各菜品展示场景读取 */
export function rememberDishSpice(name: string, level: SpiceLevel) {
  const store = readStore(spiceStoreKey)
  store[name.trim()] = level
  writeStore(spiceStoreKey, store)
}

/** 获取菜品辣度标识 */
export function dishSpice(name: string): SpiceLevel {
  const key = name.trim()
  const cached = readStore(spiceStoreKey)[key] as SpiceLevel | undefined
  return SPICE_BY_NAME[key] ?? cached ?? '不辣'
}

/** 本地已按菜名收录的真实菜品图片 */
export function knownDishImage(name: string): string {
  return IMAGE_BY_NAME[name.trim()] ?? ''
}

export function defaultDishImage(): string {
  return fallbackImage
}

const KEYWORDS: [string, string][] = [
  ['土豆', 'potato'],
  ['豆腐', 'tofu'],
  ['鸡', 'chicken'],
  ['鱼', 'fish'],
  ['牛', 'beef'],
  ['虾', 'shrimp'],
  ['排骨', 'ribs'],
  ['肉', 'pork'],
  ['蛋', 'egg'],
  ['面', 'noodle'],
  ['饭', 'rice'],
  ['汤', 'soup']
]

function toEnglishQuery(name: string): string {
  const parts: string[] = []
  for (const [zh, en] of KEYWORDS) {
    if (name.includes(zh) && !parts.includes(en)) parts.push(en)
  }
  return parts.slice(0, 2).join(' ')
}

/** 按菜品名称检索真实图片：优先本地按菜名收录图，其次在线检索（TheMealDB），失败则用通用真实菜品图兜底 */
export async function searchDishImage(name: string): Promise<string> {
  const key = name.trim()
  if (!key) return fallbackImage
  const known = IMAGE_BY_NAME[key]
  if (known) return known
  const cached = readStore(imgStoreKey)[key]
  if (cached) return cached
  const query = toEnglishQuery(key)
  if (query) {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`)
      if (res.ok) {
        const data = (await res.json()) as { meals?: { strMealThumb?: string }[] | null }
        const thumb = data.meals?.[0]?.strMealThumb
        if (thumb) {
          const store = readStore(imgStoreKey)
          store[key] = thumb
          writeStore(imgStoreKey, store)
          return thumb
        }
      }
    } catch {
      /* 在线检索失败时使用兜底图 */
    }
  }
  return fallbackImage
}
