import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createBootstrap } from 'bootstrap-vue-next'
import DefaultLayout from '../default.vue'
import { extractMarkup } from '@/utils/extract-markup'

describe('DefaultLayout markup extraction', () => {
  it('replaces the content slot with a placeholder', () => {
    const wrapper = mount(DefaultLayout, {
      props: { pageTitle: 'Test' },
      slots: { content: '<p>Page content</p><div class="card">More</div>' },
      global: { plugins: [createBootstrap()] },
    })

    expect(extractMarkup(wrapper.find('main').element)).toBe(
      [
        '<main>',
        '  <div class="container-xl">',
        '    <div class="row">',
        '      <div class="col"><!-- slot content --></div>',
        '    </div>',
        '  </div>',
        '</main>',
      ].join('\n'),
    )
    wrapper.unmount()
  })
})
