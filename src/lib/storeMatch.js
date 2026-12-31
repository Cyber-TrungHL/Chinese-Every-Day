// Từ câu khách nói (chữ Hán) tìm ra món hàng và câu quen thuộc. Hàm thuần, chạy không cần mạng.
import { PRODUCTS } from '../data/store/products.js'
import { PHRASES } from '../data/store/phrases.js'

// Cách khách hay gọi khác với tên trong danh sách
const ALIASES = {
  泡面: '方便面', 桶面: '杯面', 饭团: '三角饭团', 盒饭: '便当', 鱼饼: '关东煮', 年糕条: '辣炒年糕', 火腿肠: '香肠', 烤肠: '香肠',
  香蕉奶: '香蕉牛奶', 雪糕: '冰棍', 冰激凌: '冰淇淋', 冰块: '冰杯', 水: '矿泉水', 美式: '冰美式', 解酒药: '解酒饮料', 功能饮料: '能量饮料',
  烟: '香烟', 火机: '打火机', 真露: '烧酒', 玛格丽: '米酒', 马格利: '米酒',
  卫生纸: '纸巾', 餐巾纸: '纸巾', 抽纸: '纸巾', 姨妈巾: '卫生巾', 安全套: '避孕套', 套套: '避孕套', 刮胡刀: '剃须刀', 唇膏: '润唇膏', 防晒: '防晒霜',
  皮筋: '发圈', 伞: '雨伞', 热贴: '暖宝宝', 创口贴: '创可贴', 数据线: '充电线', 充电头: '充电器', 移动电源: '充电宝', 笔: '圆珠笔', 透明胶: '胶带',
  感冒: '感冒药', 发烧: '退烧药', 头疼: '止痛药', 头痛: '止痛药', 牙疼: '止痛药', 消化不良: '消化药',
  塑料袋子: '塑料袋', 收据: '小票', 发票: '小票', 汤勺: '勺子', 微波: '微波炉', 开水: '热水', 流量卡: '电话卡', 公交卡: '交通卡', 地铁卡: '交通卡', 取钱: '取款机', 提款机: '取款机', 寄东西: '快递',
}

const ITEMS = new Map(PRODUCTS.flatMap((g) => g.items.map(([zh, py, vi, ko]) => [zh, { zh, py, vi, ko, who: 'me', group: g.title }])))
const KEYS = [...[...ITEMS.keys()].map((zh) => [zh, zh]), ...Object.entries(ALIASES).filter(([a]) => !ITEMS.has(a))].sort((a, b) => b[0].length - a[0].length)

// Tên một chữ (水, 烟, 笔…) không tính khi nằm trong các từ này
const NOT_ITEM = /水果|抽烟|吸烟|雨水|口水|洗手/g

// Khớp tên dài trước: “香蕉牛奶” không kéo theo “香蕉” và “牛奶”
export function matchItems(text, max = 4) {
  let rest = text
  const found = new Map()
  for (const [key, zh] of KEYS) {
    if (!(key.length === 1 ? rest.replace(NOT_ITEM, '|') : rest).includes(key)) continue
    rest = rest.replaceAll(key, '|')
    found.set(zh, { ...ITEMS.get(zh), at: text.indexOf(key) })
  }
  return [...found.values()].sort((a, b) => a.at - b.at).slice(0, max)
}

const letters = (s) => [...s].filter((c) => /\p{Script=Han}/u.test(c))
const GUEST = PHRASES.flatMap((g) => g.items).filter(([who]) => who === 'guest')

// Câu gần giống một câu khách hay nói đã có sẵn thì dùng luôn nghĩa đã soạn
export function matchPhrase(text) {
  const a = letters(text)
  let best = null
  for (const [, zh, , vi] of GUEST) {
    const b = letters(zh)
    const pool = [...b]
    const same = a.filter((c) => {
      const i = pool.indexOf(c)
      if (i >= 0) pool.splice(i, 1)
      return i >= 0
    }).length
    const score = (2 * same) / (a.length + b.length || 1)
    if (score >= 0.9 && (!best || score > best.score)) best = { zh, vi, score }
  }
  return best
}

// Từ ngày 1/1 của năm tròn 19 tuổi mới được mua rượu, thuốc lá (luật Hàn Quốc tính theo năm sinh)
export const adultBirthYear = (year) => year - 19
