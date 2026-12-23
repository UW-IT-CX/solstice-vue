// Vue template compiler transform (runs at build time, in Node).
//
// Adds `data-extract-slot` to any plain element whose only child is a <slot>,
// e.g. `<div class="col"><slot /></div>`, so extractMarkup() can replace the
// slot content with a placeholder. The rendered DOM has no record of which
// nodes came from a slot, so this has to be decided when the template compiles.
//
// Register in vite.config.js:
//   vue({ template: { compilerOptions: { nodeTransforms: [markupSlotTransform] } } })

// Values of @vue/compiler-core's NodeTypes / ElementTypes (const enums, not exported at runtime).
const NODE_ELEMENT = 1
const NODE_TEXT = 2
const NODE_COMMENT = 3
const NODE_ATTRIBUTE = 6
const ELEMENT_TYPE_ELEMENT = 0
const ELEMENT_TYPE_SLOT = 2

const SLOT_ATTR = 'data-extract-slot'

function isIgnorable(child) {
  return child.type === NODE_COMMENT || (child.type === NODE_TEXT && child.content.trim() === '')
}

export function markupSlotTransform(node) {
  if (node.type !== NODE_ELEMENT || node.tagType !== ELEMENT_TYPE_ELEMENT) return

  const children = node.children.filter((child) => !isIgnorable(child))
  const onlySlot =
    children.length === 1 &&
    children[0].type === NODE_ELEMENT &&
    children[0].tagType === ELEMENT_TYPE_SLOT
  if (!onlySlot) return

  if (node.props.some((prop) => prop.type === NODE_ATTRIBUTE && prop.name === SLOT_ATTR)) return

  node.props.push({
    type: NODE_ATTRIBUTE,
    name: SLOT_ATTR,
    nameLoc: node.loc,
    value: undefined,
    loc: node.loc,
  })
}
