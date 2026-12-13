# Juropolis website

Source for [juropolis.me](https://juropolis.me), the home of Juropolis and its apps. It is a small static site served with GitHub Pages. There is no build step.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Juropolis home page |
| `/tvcontrol/` | Redirects to [tvcontrol.tech](https://tvcontrol.tech/), TVControl's own site |
| `/404.html` | Not-found page (GitHub Pages serves it automatically) |

Privacy policies live on each app's own site (for example `tvcontrol.tech/privacy/`).

## Structure

```
.
├── index.html
├── 404.html
├── tvcontrol/index.html     redirect to tvcontrol.tech
├── robots.txt, sitemap.xml, llms.txt, site.webmanifest, apple-touch-icon.png
└── assets/
    ├── style.css, main.js
    ├── favicon.svg          Juropolis mark
    ├── tvcontrol-logo.png   TVControl app icon (512px source; the page uses img/tvcontrol-logo.webp)
    ├── fonts/               Noto Sans Mono, Latin + box-drawing subset (OFL, self-hosted)
    └── img/                 icons, og.jpg share image, app screenshots
```

Fonts are self-hosted so the site makes no third-party requests.

## Run locally

Any static file server works. For example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

1. Push to `main`.
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, and select `main` and `/ (root)`.
3. Keep `juropolis.me` as the custom domain and enable **Enforce HTTPS**.

### DNS (Namecheap)

- Four `A` records for host `@`, pointing to GitHub Pages' IP addresses (see the [GitHub Pages docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for the current list).
- A `CNAME` record for host `www`, pointing to `<github-username>.github.io`.

## Contact

[support@juropolis.me](mailto:support@juropolis.me)

## License

Copyright (c) 2026 Juropolis. All rights reserved.