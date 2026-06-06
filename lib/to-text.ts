/**
 * 安全的文本转换——防白屏第一层。
 * 任何 destination、任何 AI 返回格式都不白屏。
 */

/** 单值安全转 string */
export function safeText(value: any): string {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value)

  if (Array.isArray(value)) {
    return value.map(safeText).filter(Boolean).join('、')
  }

  if (typeof value === 'object') {
    return (
      value.name ||
      value.title ||
      value.summary ||
      value.description ||
      value.detail ||
      value.moment ||
      value.location ||
      value.reason ||
      JSON.stringify(value)
    )
  }

  return String(value)
}

/** 安全转数组——null/undefined/non-array 都返回 [] */
export function safeArray(value: any): any[] {
  if (!value) return []
  return Array.isArray(value) ? value : [value]
}

/**
 * 安全转展示列表——把任何值转为统一结构的展示对象列表。
 * 自动探测数组元素是 string、{name}、{title}、{label} 还是 {item} 对象。
 */
export function safeList(value: any): { label: string; fallback: string }[] {
  const arr = safeArray(value)
  return arr.map((item: any) => {
    if (item == null) return { label: '', fallback: '' }
    if (typeof item === 'string' || typeof item === 'number') {
      return { label: String(item), fallback: String(item) }
    }
    const label =
      item.name || item.title || item.label || item.item || item.dish || item.category || ''
    const fallback = label || JSON.stringify(item).slice(0, 80)
    return { label, fallback }
  })
}

// ---------- backward compat aliases ----------

/** @deprecated use safeText */
export function toText(value: any): string {
  return safeText(value)
}

/** @deprecated use safeArray */
export function toArray(value: any): any[] {
  return safeArray(value)
}