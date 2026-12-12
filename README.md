# Krab Shack Studios site (redirect)

The Krab Shack Studios website moved to **https://krabshackstudios.github.io/** (repo `krabshackstudios/krabshackstudios.github.io`).

This repo (`krabshackgames/krabshackgames.github.io`) now only serves a redirect, so older links keep working:

- `index.html` redirects to https://krabshackstudios.github.io/ (meta refresh + JavaScript, with a clickable fallback link). Query strings and `#section` links are kept.
- `404.html` redirects any old deep link to the same path on https://krabshackstudios.github.io/, keeping the query string and `#section`.

The earlier site files are kept in this repo's git history.
