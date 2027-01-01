# Blogger Plus

A userscript that gives the Blogger admin at draft.blogger.com a dark mode, and replaces the tiny native blog list with a big one that has favicons and search.

Blogger has no built-in dark mode for its admin. This script adds one, follows your device setting by default, and lets you switch with a moon/sun toggle at the bottom right. Right-click the toggle to go back to Auto.

## Install

You need a userscript manager first, for example [Tampermonkey](https://www.tampermonkey.net/).

Then install the script from [Greasy Fork: Blogger Plus](https://greasyfork.org/en/scripts/614185-blogger-plus), or install it directly from this repository:

[Install blogger-plus.user.js](https://raw.githubusercontent.com/j0shed/blogger-plus/main/blogger-plus.user.js)

Either way it updates itself. Installs from this repository update from this repository, using the update address in the script header. Installs from Greasy Fork update from Greasy Fork. Your script manager checks about once a day, and you can force a check in its dashboard.

## What it does

- Dark mode for the posts list, left nav, header, dialogs, menus, Settings, Theme, and Stats
- A big blog list in light and dark mode: 420px wide, full display height, search box, blog count, Close blog list button
- Favicon next to every blog, with the blog hostname under its name, and a check mark on the current blog
- Keyboard support in the blog list: type to search, arrow keys to move, Enter to open the highlighted blog, Escape to close
- Post editor title field and HTML view in dark mode
- Compose view body, which lives in its own iframe, styled separately so post colours such as a red heading with white text stay as written
- Dialogs, including the Publish post dialog, get a solid opaque background so post content does not show through

## How the favicons work

Blogger does not expose any other blog's public address or favicon in the admin page, only the current blog's View blog link. So the script learns. On every admin page it records the current blog's name and address in your browser's local storage, and from then on that blog shows its real favicon in the list, loaded from the blog's own `/favicon.ico`.

Blogs you have not visited yet show a coloured letter tile instead of a broken image. Visit a blog once and its favicon is learned for good. If a blog has no `/favicon.ico` of its own, the script falls back to Google's favicon service for that hostname.

## What it does not cover

- The Google apps panel, which lives in a Google-owned cross-origin iframe. A userscript cannot style inside that iframe.
- Post content colours inside the editor are left mostly alone, on purpose.

## Privacy

No tracking, no analytics, no ads. The script stores two things in local storage on draft.blogger.com: your dark, light, or Auto choice under `blogger-dark-mode`, and the blog addresses it has learned under `blogger-dark-blog-map`. Favicon images are loaded from each blog's own site, with Google's favicon service as a fallback when a blog has no favicon of its own.

## Credits

- Original code by Joshua Shear, Shear LLC. No third-party code is copied into the script.
- [Tampermonkey](https://www.tampermonkey.net/), the userscript manager this is developed and tested with.
- [Greasy Fork](https://greasyfork.org/), which hosts the public listing and serves updates to installs from there. Greasy Fork is open source, GPL-3.0, by Jason Barnabe and contributors.
- Google's favicon service at google.com/s2/favicons, used only as a fallback when a blog has no `/favicon.ico` of its own.
- Blogger is a Google service. This script is not affiliated with or endorsed by Google.

## License

MIT. See [LICENSE](LICENSE).

## Development

The script file in this repository is the shipped artifact, readable and non-minified. Greasy Fork syncs from the raw file on the `main` branch. Every release bumps `@version` in the script header, because both Tampermonkey and Greasy Fork only publish an update when the version increases.
