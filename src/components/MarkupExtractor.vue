<template>
  <!--
    Hover overlay drawn on top of the hovered [data-extract-markup] element.
    It is teleported to <body> so the marked element's own DOM is never modified.
  -->
  <Teleport to="body">
    <div
      v-if="target && rect && !showOffcanvas"
      ref="overlay"
      class="markup-extractor-overlay"
      :style="overlayStyle"
    >
      <BButton size="sm" variant="danger" class="markup-extractor-btn" @click="openMarkup">
        show markup
      </BButton>
    </div>
  </Teleport>

  <BOffcanvas v-model="showOffcanvas" title="Markup Extractor" placement="end" no-header>
    <!--
      Prism's toolbar plugin wraps the <pre> in a new element, so the <pre>/<code>
      are built in renderCode() and Vue only owns this empty container.
    -->
    <h2>Markup extractor</h2>
    <div ref="codeContainer" class="markup-extractor-code" />
  </BOffcanvas>
</template>

<script setup>
  import { computed, ref, useTemplateRef, watch, watchPostEffect } from 'vue'
  import { useEventListener } from '@vueuse/core'
  import { BButton, BOffcanvas } from 'bootstrap-vue-next'
  import { extractMarkup, findExtractTarget } from '@/utils/extract-markup'

  const overlay = useTemplateRef('overlay')
  const codeContainer = useTemplateRef('codeContainer')
  const target = ref(null)
  const rect = ref(null)
  const markup = ref('')
  const showOffcanvas = ref(false)

  const overlayStyle = computed(() => ({
    top: `${rect.value.top}px`,
    left: `${rect.value.left}px`,
    width: `${rect.value.width}px`,
    height: `${rect.value.height}px`,
  }))

  function updateRect() {
    if (target.value?.isConnected) {
      rect.value = target.value.getBoundingClientRect()
    } else {
      target.value = null
      rect.value = null
    }
  }

  watch(target, updateRect)

  function onMouseOver(event) {
    // Moving onto the "show markup" button keeps the current target active.
    if (overlay.value?.contains(event.target)) return
    target.value = findExtractTarget(event.target)
  }

  function onMouseOut(event) {
    // Pointer left the window.
    if (!event.relatedTarget) target.value = null
  }

  function openMarkup() {
    markup.value = extractMarkup(target.value)
    showOffcanvas.value = true
  }

  // Renders `markup` as a Prism-highlighted block with the copy-to-clipboard toolbar.
  // Prism is loaded globally from the CDN in index.html; without it, plain text is shown.
  function renderCode(container, source) {
    const pre = document.createElement('pre')
    const code = document.createElement('code')
    pre.className = 'language-markup'
    pre.setAttribute('data-copy-label', 'Copy markup to clipboard')
    code.className = 'language-markup'
    code.textContent = source
    pre.appendChild(code)
    container.replaceChildren(pre)

    window.Prism?.highlightElement(code)
  }

  watchPostEffect(() => {
    if (codeContainer.value) renderCode(codeContainer.value, markup.value)
  })

  useEventListener(document, 'mouseover', onMouseOver, { passive: true })
  useEventListener(document, 'mouseout', onMouseOut, { passive: true })
  useEventListener(window, 'scroll', updateRect, { capture: true, passive: true })
  useEventListener(window, 'resize', updateRect, { passive: true })

  defineExpose({ openMarkup })
</script>

<style scoped>
  .markup-extractor-overlay {
    position: fixed;
    z-index: 1040; /* below Bootstrap's offcanvas (1045) */
    outline: 2px solid red;
    pointer-events: none;
  }

  .markup-extractor-btn {
    position: absolute;
    top: 0;
    right: 0;
    pointer-events: auto;
    border-radius: 0;
  }

  .markup-extractor-code :deep(pre[class*='language-']) {
    margin: 0;
    font-size: 0.8125rem;
    overflow-x: hidden;
  }

  /* Wrap long lines instead of scrolling horizontally (Prism's theme sets `white-space: pre`). */
  .markup-extractor-code :deep(pre[class*='language-']),
  .markup-extractor-code :deep(code[class*='language-']) {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
</style>
