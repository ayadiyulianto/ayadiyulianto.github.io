# ayadiyulianto.github.io

Personal portfolio of Adi Yulianto, live at https://ayadiyulianto.github.io.

It's a custom Jekyll site with no theme and no plugins, and GitHub Pages builds it automatically on every push to `main`.

## Editing content

All text is in [`_data/profile.yml`](_data/profile.yml): about, experience, projects, education, skills and social links. Give any experience or project a `url` and its whole card becomes a link.

## Structure

```
_config.yml            site settings
_data/profile.yml      content
_layouts/default.html  HTML skeleton
_includes/             head, sidebar, icons, tag pills
index.html             the page (renders profile.yml)
assets/css/style.css   styles
assets/js/main.js      cursor spotlight + active nav highlight
```

## Local preview

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```
