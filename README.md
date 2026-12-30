# Md. Sorup Rohan: Portfolio

My personal portfolio: a single-page site built with plain **HTML, CSS and JavaScript**. It has no build step, no backend and no dependencies, so it can be hosted for free on GitHub Pages.

## Features

- One page with sections for About, Journey, Research, Projects, Skills, Achievements and Contact
- Light and dark themes that follow the system setting, with a manual toggle that remembers your choice
- Project cards you can filter by category (AI & ML, Web, Mobile, Systems & Graphics, Hardware & IoT), plus a "show all" toggle
- A contact form that needs no server: it opens the visitor's email app with the message filled in
- Responsive layout, keyboard-accessible, and respects `prefers-reduced-motion`

## Structure

```
index.html          all page content
css/style.css       styles (colour tokens at the top)
js/main.js          theme, menu, filters, scroll reveal, contact form
assets/img/         profile photo
assets/sorupCV.pdf  downloadable CV (built from sorupCV.tex)
```

## Editing content

All content is in `index.html`:

- **Add a project:** copy an `<article class="project">` block. Set `data-category` to one or more of `ai web mobile systems hardware`. Add the `featured` class to show it before "Show all projects" is clicked.
- **Change colours:** edit the variables under `:root` (light) and `[data-theme="dark"]` in `css/style.css`.
- **Reorder the CV projects:** rearrange the names in the `\cvprojects{...}` line of `assets/sorupCV.tex`. Leave a name out to hide that project.
- **Update the CV:** edit `assets/sorupCV.tex`, compile it (for example on [Overleaf](https://www.overleaf.com)), and replace `assets/sorupCV.pdf`.

## Deploying to GitHub Pages

1. Push this folder to a repository. Name it `soruprohan.github.io` to serve it at `https://soruprohan.github.io`.
2. In the repository, open **Settings → Pages**, set **Source** to *Deploy from a branch*, and choose `main` / `root`.
3. Wait a minute, then open the URL.

## License

See [LICENSE](LICENSE). You're welcome to take inspiration, but please build your own portfolio rather than copying this one.
