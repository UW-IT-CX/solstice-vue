<template>
  <DefaultLayout :page-title="pageTitle">
    <template #content>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid blanditiis expedita
        pariatur ab, tempore illo est, ea ipsum saepe quam dignissimos fugit! Iusto omnis excepturi
        facilis deleniti? Officiis, ad illum.
      </p>
      <TheWelcome></TheWelcome>
      <HelloWorld></HelloWorld>
    </template>
  </DefaultLayout>
</template>

<script>
  import DefaultLayout from '@/layouts/default.vue'
  import HelloWorld from '@/components/HelloWorld.vue'

  export default {
    name: 'PagesIndex',
    components: {
      DefaultLayout,
      HelloWorld,
    },
    data() {
      return {
        pageTitle: 'Home',
      }
    },
    methods: {},
  }
</script>
