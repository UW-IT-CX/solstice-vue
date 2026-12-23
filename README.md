# solstice-vue

A Vue 3 and Vite starter template for building University of Washington HTML/CSS templates, page layouts, and markup. It uses [Solstice](https://github.com/uw-it-aca/solstice-theme), the UW-themed Bootstrap 5.3 theme, and includes:

- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/) and [BootstrapVueNext](https://bootstrap-vue-next.github.io/bootstrap-vue-next/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Vue Router with file-based routes
- A default UW page layout
- Vitest, Oxlint, and Oxfmt

## Create a new app

On GitHub, select **Use this template** > **Create a new repository**, then clone the new repository to your machine.

### Requirements

Use a Node.js version supported by this project: `^22.18.0` or `>=24.12.0`.

### Install and run

```sh
npm install
npm run dev
```

Vite prints the local development URL. The development server reloads the page as you edit the source files.

## Configure the app

After creating a repository from the template:

1. **Set the package name.** Update `name` in `package.json` to match your app.
2. **Set the application name.** Change `appName` in `src/layouts/default.vue`. The default layout uses it to build the browser title in the format `Page Title - App Name`.
3. **Update the HTML metadata.** In `index.html`, set the language, default title, description, and favicon as needed.
4. **Replace the sample content.** Update the pages in `src/pages/` and the header, footer, and page container in `src/layouts/default.vue`.
5. **Add your own components.** Put reusable Vue components in `src/components/`.

### Add pages and routes

Vue Router generates routes from the Vue files in `src/pages/`. For example:

- `src/pages/index.vue` becomes `/`
- `src/pages/about.vue` becomes `/about`
- `src/pages/help/contact.vue` becomes `/help/contact`

No manual route registration is needed. A page can use the default layout like this:

```vue
<template>
  <DefaultLayout page-title="Example">
    <template #content>
      <h1 class="h2">Example</h1>
      <p>Replace this with your page content.</p>
    </template>
  </DefaultLayout>
</template>

<script setup>
  import DefaultLayout from '@/layouts/default.vue'
</script>
```

The `page-title` value is used by the layout when setting `document.title`. Page content goes in the layout's named `content` slot.

### Use Solstice and Bootstrap

Global styles and plugins are registered in `src/main.js`. This includes Bootstrap's JavaScript, Bootstrap Icons, the compiled Solstice theme, Solstice Vue styles, and BootstrapVueNext styles.

Use Bootstrap's grid, utility classes, and components to build page markup. For example, the default layout uses `container-xl`, `row`, `col`, and spacing/color utilities. Add app-specific styles in your Vue components or a stylesheet imported by `src/main.js`.

Avoid importing another copy of Bootstrap CSS over the Solstice theme unless you intentionally want to replace the UW styling.

## Project structure

```text
├── index.html              # HTML entry point and document metadata
├── vite.config.js          # Vite plugins, aliases, and build configuration
├── src/
│   ├── main.js             # App setup and global CSS imports
│   ├── app.vue             # Root Vue component
│   ├── components/         # Reusable components
│   ├── layouts/            # Shared page layouts
│   ├── pages/              # File-based routes
│   └── router/index.js     # Vue Router setup
└── public/                 # Static files copied without processing
```

The `@` alias points to `src/`.

## Available scripts

| Command               | Description                                                      |
| --------------------- | ---------------------------------------------------------------- |
| `npm run dev`         | Start the Vite development server with hot reload.               |
| `npm run build`       | Build the production site into `dist/`.                          |
| `npm run preview`     | Preview the production build locally. Run `npm run build` first. |
| `npm test`            | Run unit tests with Vitest.                                      |
| `npm run coverage`    | Run Vitest once with coverage reporting.                         |
| `npm run oxlint`      | Lint the project with Oxlint.                                    |
| `npm run oxlint:fix`  | Lint and apply available fixes.                                  |
| `npm run oxfmt`       | Format files in `src/` with Oxfmt.                               |
| `npm run oxfmt:check` | Check formatting without changing files.                         |

## Deployment notes

`npm run build` writes the deployable site to `dist/`. The router uses HTML5 history mode, so the production web server or static host must rewrite unknown application routes to `index.html`. Otherwise, refreshing a route such as `/about` can return a 404.

See the [Vite deployment guide](https://vite.dev/guide/static-deploy.html) for hosting options and the [Vite configuration reference](https://vite.dev/config/) for additional configuration.

## Recommended IDE setup

### VS Code

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur). The workspace recommends the Vitest, EditorConfig, and Oxc extensions and includes `.vscode/settings.json` with Oxc formatting and safe lint-fix settings.

### Zed

[Zed](https://zed.dev/) with the [Vue extension](https://zed.dev/docs/languages/vue) for Vue language support. The repository includes `.zed/settings.json`, which configures Oxlint and Oxfmt as language servers and sets Oxfmt as the formatter for supported languages.

## Recommended browser setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)
