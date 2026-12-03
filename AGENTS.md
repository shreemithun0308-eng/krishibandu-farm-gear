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

- Build owner WhatsApp URLs through the shared phone-validation helper; invalid or missing numbers must never create outbound contact links.
- Offline demo owner accounts hash passwords with Web Crypto PBKDF2 in localStorage; equipment listings carry `ownerId`, and owner views/actions strictly isolate listings and booking decisions to the signed-in owner while preserving missing legacy booking status as pending.
