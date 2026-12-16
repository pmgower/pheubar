# Pheubar

Pheubar's website (pheubar.com): a short intro with YouTube, Twitch and Ko-fi links, and the free WoW
Forever addons: Emberkeep, BagQuests and Quivermark.

Plain HTML and CSS, no build step. GitHub Pages publishes `main` as it is.

- `index.html`: the home page, with an Addons section holding a card per addon
- `emberkeep.html`, `bagquests.html`, `quivermark.html`: one page per addon
- `assets/site.css`, `assets/site.js`: shared style and the screenshot gallery buttons
- `assets/img/`: logos and screenshots (WebP, max 1400 px wide)

## At each addon release

1. On the addon's page, update "Version X, released ..." in the hero and add the new version at the top
   of "What's new" (keep the last three).
2. In `index.html`, update the version on that addon's card.
