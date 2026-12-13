// Mossmere 中文运行时翻译层
// ------------------------------------------------------------------
// 目标：
//   1. 不改动任何游戏逻辑模块，保持模拟确定性与原有 225 项测试通过。
//   2. 只在文本进入 DOM 的出口翻译；data-act / class / SVG path 等
//      逻辑字符串不参与，避免破坏交互。
//   3. 词典分文件维护，便于增补与向上游同步。
//
// 机制：hook Element.innerHTML / Node.textContent 的 setter 与 setAttribute，
// 对「标签之间的文本节点」和「白名单可见属性」做整词短语替换。
// 替换幂等：译文中若无英文 key，二次处理不会改动。

import { ZH_UI } from './zh-ui.js'
import { ZH_STORY } from './zh-story.js'
import { ZH_WORLD } from './zh-world.js'
import { ZH_PANELS } from './zh-panels.js'
import { ZH_NAMES } from './zh-names.js'
import { ZH_EXTRA } from './zh-extra.js'

const ZH = Object.assign({}, ZH_WORLD, ZH_PANELS, ZH_NAMES, ZH_STORY, ZH_UI, ZH_EXTRA)
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const entries = Object.keys(ZH).filter(k => k && ZH[k]).sort((a, b) => b.length - a.length)
const pattern = entries.map(esc).join('|')
const combined = new RegExp('(^|[^A-Za-z])(' + pattern + ')(?![A-Za-z])', 'g')
const hasLatin = /[A-Za-z]/

export function t(s){
  if (typeof s !== 'string' || !s || !hasLatin.test(s)) return s
  return s.replace(combined, (m, pre, en) => pre + (ZH[en] ?? en))
}

const VISIBLE_ATTR = '(aria-label|data-tip|title|placeholder|alt|data-tip)="([^"]*)"'

function translateHTML(html){
  if (!html || typeof html !== 'string') return html
  // 按标签切分：标签原样保留，标签之间的文本片段（含首尾）统一翻译
  html = html.replace(/<[^>]*>|[^<]+/g, seg => seg.charAt(0) === '<' ? seg : t(seg))
  // 白名单属性的值
  html = html.replace(new RegExp(VISIBLE_ATTR, 'g'), (m, k, v) => k + '="' + t(v) + '"')
  return html
}

const rawInner = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML')
Object.defineProperty(Element.prototype, 'innerHTML', {
  configurable: true,
  get(){ return rawInner.get.call(this) },
  set(v){ rawInner.set.call(this, translateHTML(v)) }
})

const rawText = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent')
Object.defineProperty(Node.prototype, 'textContent', {
  configurable: true,
  get(){ return rawText.get.call(this) },
  set(v){ rawText.set.call(this, typeof v === 'string' ? t(v) : v) }
})

const rawSetAttr = Element.prototype.setAttribute
Element.prototype.setAttribute = function(name, value){
  if ((name === 'aria-label' || name === 'data-tip' || name === 'title' || name === 'placeholder' || name === 'alt') && typeof value === 'string') value = t(value)
  return rawSetAttr.call(this, name, value)
}

export { t as translate, ZH }
