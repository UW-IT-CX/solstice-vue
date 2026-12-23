import { describe, it, expect } from 'vitest'
import { compileTemplate } from 'vue/compiler-sfc'
import { markupSlotTransform } from '../markup-slot-transform'

function compile(source) {
  return compileTemplate({
    source,
    filename: 'Test.vue',
    id: 'test',
    compilerOptions: { nodeTransforms: [markupSlotTransform] },
  }).code
}

describe('markupSlotTransform', () => {
  it('marks an element whose only child is a slot', () => {
    expect(compile('<div class="col"><slot name="content" /></div>')).toContain(
      '"data-extract-slot"',
    )
    expect(compile('<p>\n  <!-- note -->\n  <slot>fallback</slot>\n</p>')).toContain(
      '"data-extract-slot"',
    )
  })

  it('leaves elements alone when the slot has siblings or there is no slot', () => {
    expect(compile('<div><h2>Title</h2><slot /></div>')).not.toContain('data-extract-slot')
    expect(compile('<div><span>text</span></div>')).not.toContain('data-extract-slot')
  })
})
