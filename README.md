# Pheubar

Pheubar's website (pheubar.com): a short intro with YouTube, Twitch and Ko-fi links, and the free WoW
Forever addons: Emberkeep, BagQuests and Quivermark.

Plain HTML and CSS, no build step. GitHub Pages publishes `main` as it is.

- `index.html`: the home page, with an Addons section holding a card per addon
- `emberkeep.html`, `bagquests.html`, `quivermark.html`: one page per addon
- `assets/site.css`, `assets/site.js`: shared style and the screenshot gallery buttons
- `assets/img/`: logos and screenshots (WebP, max 1400 px wide)

## At each addon release

Nothing to edit. Versions and "What's new" are read in the browser from each addon's GitHub Releases
(the `v*` tag that publishes to CurseForge also makes the release). "What's new" shows the bullets under
the release notes' own `## X.Y.Z` heading, for the last three releases that have one.
