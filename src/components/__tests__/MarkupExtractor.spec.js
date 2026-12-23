import { describe, it, expect, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createBootstrap } from 'bootstrap-vue-next'
import MarkupExtractor from '../MarkupExtractor.vue'

describe('MarkupExtractor', () => {
  let wrapper
  let host

  afterEach(() => {
    wrapper?.unmount()
    host?.remove()
    document.body.innerHTML = ''
    delete window.Prism
  })

  async function setup() {
    host = document.createElement('div')
    host.innerHTML = '<div id="marked" data-extract-markup><p>Hello</p></div><p id="plain">x</p>'
    document.body.appendChild(host)
    wrapper = mount(MarkupExtractor, {
      attachTo: document.body,
      global: { plugins: [createBootstrap()] },
    })
    await nextTick()
  }

  const button = () => document.querySelector('.markup-extractor-btn')

  it('shows the button only while a marked element is hovered', async () => {
    await setup()
    expect(button()).toBeNull()

    document
      .querySelector('#marked p')
      .dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    await nextTick()
    expect(button()?.textContent.trim()).toBe('show markup')

    // hovering the button itself keeps it visible
    button().dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    await nextTick()
    expect(button()).not.toBeNull()

    document.querySelector('#plain').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    await nextTick()
    expect(button()).toBeNull()
  })

  it('opens the offcanvas with the extracted markup', async () => {
    await setup()
    document.querySelector('#marked').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    await nextTick()
    button().click()
    await nextTick()
    await nextTick()

    expect(document.querySelector('.offcanvas')?.textContent).toContain(
      '<div id="marked">\n  <p>Hello</p>\n</div>',
    )
  })
  it('highlights the markup with Prism when it is loaded', async () => {
    window.Prism = { highlightElement: vi.fn() }
    await setup()
    document.querySelector('#marked').dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    await nextTick()
    button().click()
    await nextTick()
    await nextTick()

    const code = document.querySelector('.offcanvas pre.language-markup > code.language-markup')
    expect(code?.textContent).toBe('<div id="marked">\n  <p>Hello</p>\n</div>')
    expect(window.Prism.highlightElement).toHaveBeenLastCalledWith(code)
  })
})
