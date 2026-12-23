<template>
  <header>header</header>
  <main>
    <slot name="content" />
  </main>
  <footer>
     Copyright &copy; {{ currentYear }} University of Washington
  </footer>
</template>

<script>
  export default {
    name: "DefaultLayout",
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
        appName: "App Name",
        // automatically set year
        currentYear: new Date().getFullYear(),
      };
    },
    created: function () {
      // constructs page title in the following format "Page Title - AppName"
      // document.title = this.pageTitle + " - " + this.appName;
      document.title = `${this.pageTitle} - ${this.appName}`;
    },
  };
</script>
