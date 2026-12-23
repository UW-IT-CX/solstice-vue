import { describe, it, expect } from 'vitest'
import { extractMarkup, findExtractTarget } from '../extract-markup'

function html(str) {
  const wrap = document.createElement('div')
  wrap.innerHTML = str.trim()
  return wrap.firstElementChild
}

describe('extractMarkup', () => {
  it('indents nested elements and keeps text-only elements on one line', () => {
    const el = html(
      '<div class="card" data-extract-markup><div class="card-body"><h1>Hi  there</h1><br></div></div>',
    )
    expect(extractMarkup(el)).toBe(
      [
        '<div class="card">',
        '  <div class="card-body">',
        '    <h1>Hi there</h1>',
        '    <br>',
        '  </div>',
        '</div>',
      ].join('\n'),
    )
  })

  it('strips Vue scoped/tooling attributes and comments', () => {
    const el = html('<p data-v-abc123 data-v-inspector="x" id="a"><!--v-if-->text</p>')
    expect(extractMarkup(el)).toBe('<p id="a">text</p>')
  })

  it('escapes text and attribute values', () => {
    const el = html('<a title="a &quot;b&quot;">1 &lt; 2 &amp; 3</a>')
    expect(extractMarkup(el)).toBe('<a title="a &quot;b&quot;">1 &lt; 2 &amp; 3</a>')
  })

  it('replaces slot content with a placeholder', () => {
    const el = html(
      '<div class="row"><div class="col" data-extract-slot><h2>Title</h2><p>Body</p></div></div>',
    )
    expect(extractMarkup(el)).toBe(
      ['<div class="row">', '  <div class="col"><!-- slot content --></div>', '</div>'].join('\n'),
    )
  })

  it('returns an empty string for no element', () => {
    expect(extractMarkup(null)).toBe('')
  })
})

describe('findExtractTarget', () => {
  it('returns the nearest marked ancestor', () => {
    const el = html(
      '<div data-extract-markup><section data-extract-markup><span>x</span></section></div>',
    )
    const span = el.querySelector('span')
    expect(findExtractTarget(span)).toBe(el.querySelector('section'))
    expect(findExtractTarget(document.body)).toBeNull()
    expect(findExtractTarget(null)).toBeNull()
  })
})
