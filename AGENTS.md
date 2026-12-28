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

- Keep this site as a focused single-page company experience because its navigation is designed for fast quote conversion.
- Serve real client photos through Lovable Asset pointers (.asset.json) instead of committing the image files, so the repository stays light and the photos load from the CDN.
- Keep provisional solar-estimator assumptions centralized in one configuration object so the real business formula can replace them without changing the interface.
- Keep machine-readable business identity in src/lib/business-search.ts and exclude illustrative reviews and provisional simulation prices from structured data, so search consumers receive only confirmed business facts.
- Derive sitemap URLs from explicit staticData.sitemap route decisions using src/lib/sitemap.ts, so new public pages are discoverable without exposing private routes or inventing modification timestamps.
