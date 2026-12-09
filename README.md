# Krab Shack Games site

Plain static site: HTML, CSS, a little JS. No build step, no dependencies, no paid tools or fonts.

- Preview locally: `python3 -m http.server 8080` in this folder, then open http://localhost:8080
- Deploy later (needs Krab's approval): GitHub Pages or Cloudflare Pages, publish the folder root. All paths are relative.
- `tools/make_assets.py` regenerates the optimized images and font subsets from the game folders on the build box. It is not needed to host the site.

## Before it goes public
1. Make `og:image` / `twitter:image` absolute (`https://<final-host>/og.jpg`) and add `og:url` in `index.html`.
2. In `404.html`, the home link is `/`. Change it if the site lives under a project subpath.
3. Optional Colony Golf GitHub link: left out of the preview (the repo URL includes a personal name). To add it, put a link in the Colony Golf `cta-row` in `index.html` where the comment is.

## Rules this site follows
Studio name is "Krab Shack Games". Founder is just "Krab". No real name, last name, location, or X handle. No stats we can't verify. The street racer's itch page is a private draft and is not linked.
