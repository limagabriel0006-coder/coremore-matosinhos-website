<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep website translations in the site language dictionary and use the shared language context for visible text and accessible labels, so every section changes together without altering prices or contact links.
- Store the selected website language only as a browser preference, and initialise in Portuguese before reading it after hydration to keep server and browser rendering consistent.
- Derive sitemap URLs from the router using src/lib/sitemap.ts and explicit staticData.sitemap decisions, so new routes cannot silently enter the public index.
