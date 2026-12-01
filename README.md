# Oleg Ponomarev — personal research website

An English-language portfolio built with plain HTML, CSS and JavaScript. No build step, framework, package installation or server-side code is required. All fonts, illustrations and the downloadable CV are local files.

## Content

- **About** — introduction, portrait placeholder, current studies and research interests.
- **Education** — degrees, additional training and technical skills.
- **Publications** — three expandable papers, each with a summary, one illustration, DOI link and a code link where available.
- **Career** — expandable work experience and contribution bullet points.
- **Awards** — six expandable awards and competitions, with clearly marked places for award criteria and context.

The initial information comes from the supplied CV. Unspecified details are explicitly marked as placeholders. The three illustrations are original conceptual SVGs, not figures or data from the papers.

## Edit the site

For this source repository, website files are in `dist/`. In the GitHub Pages ZIP export, those same files are at the repository root.

| File | What to edit |
| --- | --- |
| `content.js` | Biography, education, publications, employment, awards, links and placeholders |
| `styles.css` | Colours, layout, typography and responsive behaviour |
| `app.js` | Page templates and navigation |
| `index.html` | Browser description, social preview title and page shell |
| `assets/cv.pdf` | Downloadable CV |
| `assets/` | Portrait and publication illustrations |

### Replace the portrait

1. Add your photograph to `assets/`, for example `portrait.jpg`.
2. In `content.js`, set `profile.portrait` to `"assets/portrait.jpg"`.
3. Set `profile.portraitAlt` to a short description, such as `"Portrait of Oleg Ponomarev"`.
4. Set `profile.portraitIsPlaceholder` to `false`.

The photo fills a fixed-ratio frame. If its crop needs adjustment, change `object-position` in `.portrait-frame img` in `styles.css`.

### Edit publications

Each object in the `publications` array has a title, authors, year, journal, description, approach, result, DOI, optional code URL, image, alt text and caption. Use relative image paths such as `assets/my-paper-figure.png`. Set `code` to an empty string to omit that link.

To remove a **Details to add** box, fill in the relevant description and then set that entry’s `placeholder` to an empty string. Update the figure caption after replacing an illustration. Remove or revise the conceptual-illustration footnote in `app.js` once actual paper figures are used.

### Add work experience or awards

Copy an object within `career` or `awards` and update its fields. Use a unique `id` containing lowercase letters and hyphens. Career contributions are an array of strings in `bullets`.

`careerPlaceholder` controls the future-role note. To remove the entire note, delete the `next-chapter` block in the `career()` template in `app.js`.

### Links to sections and papers

The site uses hash navigation, so refresh and direct links work without server routing rules:

- `#about`
- `#education`
- `#publications`
- `#publications/sensor-faults`
- `#publications/sensor-orientation`
- `#publications/lamb-waves`
- `#career`
- `#awards`

The same approach works at both a user-site root and a project-site subdirectory on GitHub Pages.

## Publish the GitHub Pages export

1. Unzip `oleg-ponomarev-github-pages.zip`.
2. Create a repository named `Olegg66.github.io` for a personal root site, or use a new project repository for a project site. If that repository already exists, merge the site files into it rather than replacing unrelated content.
3. Put the **contents** of the ZIP at the repository root: `index.html`, `styles.css`, `content.js`, `app.js`, `.nojekyll`, `assets/`, and the documentation. Do not upload the ZIP itself as the website.
4. Commit the files to `main`.
5. In **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
6. Wait for deployment. GitHub displays the website URL in the Pages settings.

GitHub reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Preview locally

Open `index.html` directly, or serve its folder:

```sh
python3 -m http.server 8000
```

For this source repository, run that command from `dist/`.

## Source maintenance

This source checkout contains private-preview hosting configuration in `.openai/hosting.json`; it is excluded from the standalone GitHub export. The export can be recreated with:

```sh
python3 scripts/export_github.py /absolute/path/oleg-ponomarev-github-pages.zip
```

The bundled Noto Sans font is distributed with its notice in `assets/FONT-LICENSE.txt`.
