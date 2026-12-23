// Helpers for extracting clean, readable markup from elements marked with
// the `data-extract-markup` attribute.

export const EXTRACT_ATTR = 'data-extract-markup'
export const EXTRACT_SELECTOR = `[${EXTRACT_ATTR}]`

// Marks the element that wraps a <slot />; its children (the slot content) are
// replaced by `<!-- slot content -->`. Added automatically at compile time by
// markup-slot-transform.js, or by hand when the slot has siblings.
export const SLOT_ATTR = 'data-extract-slot'

const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
])

// Attributes added by tooling (Vue scoped styles, devtools inspector, this helper)
// that should not appear in the extracted markup.
function isToolingAttr(name) {
  return name === EXTRACT_ATTR || name === SLOT_ATTR || name.startsWith('data-v-')
}

function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

function openTag(el) {
  const tag = el.tagName.toLowerCase()
  const attrs = Array.from(el.attributes)
    .filter((attr) => !isToolingAttr(attr.name))
    .map((attr) => (attr.value === '' ? attr.name : `${attr.name}="${escapeAttr(attr.value)}"`))
  return attrs.length ? `<${tag} ${attrs.join(' ')}>` : `<${tag}>`
}

// Child nodes worth printing: elements and non-blank text. Comments
// (e.g. Vue's `<!--v-if-->` placeholders) are dropped.
function meaningfulChildren(el) {
  return Array.from(el.childNodes).filter(
    (node) =>
      node.nodeType === Node.ELEMENT_NODE ||
      (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== ''),
  )
}

function serialize(el, depth, indent) {
  const pad = indent.repeat(depth)
  const tag = el.tagName.toLowerCase()
  const open = openTag(el)

  if (VOID_ELEMENTS.has(tag)) return `${pad}${open}`

  const close = `</${tag}>`

  if (el.hasAttribute(SLOT_ATTR)) return `${pad}${open}<!-- slot content -->${close}`

  const children = meaningfulChildren(el)

  if (children.length === 0) return `${pad}${open}${close}`

  // Element containing only text: keep it on one line.
  if (children.every((node) => node.nodeType === Node.TEXT_NODE)) {
    const text = children.map((node) => node.textContent.trim().replace(/\s+/g, ' ')).join(' ')
    return `${pad}${open}${escapeText(text)}${close}`
  }

  const lines = children.map((node) =>
    node.nodeType === Node.TEXT_NODE
      ? `${indent.repeat(depth + 1)}${escapeText(node.textContent.trim().replace(/\s+/g, ' '))}`
      : serialize(node, depth + 1, indent),
  )
  return [`${pad}${open}`, ...lines, `${pad}${close}`].join('\n')
}

/**
 * Returns the indented HTML of `el`, without Vue/tooling attributes or comments.
 * @param {Element} el
 * @param {{ indent?: string }} [options]
 * @returns {string}
 */
export function extractMarkup(el, { indent = '  ' } = {}) {
  if (!el) return ''
  return serialize(el, 0, indent)
}

/**
 * Returns the closest element (self or ancestor) with `data-extract-markup`.
 * @param {EventTarget | null} node
 * @returns {Element | null}
 */
export function findExtractTarget(node) {
  return node instanceof Element ? node.closest(EXTRACT_SELECTOR) : null
}
