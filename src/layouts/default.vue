<template>
  <header class="bg-husky-purple" data-extract-markup>
    <div class="container-xl">
      <div class="row">
        <div class="col text-white d-flex align-items-center">University of Washington</div>
      </div>
    </div>
  </header>
  <main data-extract-markup>
    <div class="container-xl">
      <div class="row">
        <div class="col"><slot name="content" /></div>
      </div>
    </div>
  </main>
  <footer class="bg-body-tertiary" data-extract-markup>
    <div class="container-xl">
      <div class="row">
        <div class="col">Copyright &copy; {{ currentYear }} University of Washington</div>
      </div>
    </div>
  </footer>
  <MarkupExtractor />
</template>

<script>
  import MarkupExtractor from '@/components/MarkupExtractor.vue'

  export default {
    name: 'DefaultLayout',
    components: { MarkupExtractor },
    props: {
      pageTitle: {
        type: String,
        required: true,
      },
    },
    data() {
      return {
        // minimum application setup overrides
        appName: 'App Name',
        // automatically set year
        currentYear: new Date().getFullYear(),
      }
    },
    created: function () {
      // constructs page title in the following format "Page Title - AppName"
      // document.title = this.pageTitle + " - " + this.appName;
      document.title = `${this.pageTitle} - ${this.appName}`
    },
  }
</script>
