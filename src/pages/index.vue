<template>
  <DefaultLayout :page-title="pageTitle">
    <template #content>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid blanditiis expedita
        pariatur ab, tempore illo est, ea ipsum saepe quam dignissimos fugit! Iusto omnis excepturi
        facilis deleniti? Officiis, ad illum.
      </p>
    </template>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from '@/layouts/default.vue'

export default {
  name: 'PagesIndex',
  components: {
    DefaultLayout,
  },
  data() {
    return {
      pageTitle: 'Home',
    }
  },
  methods: {},
}
</script>
