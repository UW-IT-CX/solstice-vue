<template>
  <header class="bg-husky-purple">
    <div class="container-xl">
      <div class="row">
        <div class="col text-white">University of Washington</div>
      </div>
    </div>
  </header>
  <main>
    <div class="container-xl">
      <div class="row">
        <div class="col"><slot name="content" /></div>
      </div>
    </div>
  </main>
  <footer class="bg-body-tertiary">
    <div class="container-xl">
      <div class="row">
        <div class="col">Copyright &copy; {{ currentYear }} University of Washington</div>
      </div>
    </div>
  </footer>
</template>

<script>
  export default {
    name: 'DefaultLayout',
    components: {},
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
