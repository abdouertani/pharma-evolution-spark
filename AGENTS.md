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

- Use the shared PageHero for inner-page opening images, including mobile; this keeps picture placement consistent across pages.
- Import supplied product photographs through Lovable Assets JSON pointers and preserve their original aspect ratio; this avoids cropping packaging and duplicating binary assets.
- External deployments use Nitro's cloudflare-pages preset with generated deployment configuration and Node compatibility; Pages requires a different output layout from Cloudflare Workers, while Lovable retains its own build target.
