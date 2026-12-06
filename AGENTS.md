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

- Public content uses separate TanStack routes and a shared site shell, so navigation and page metadata stay independently accessible.
- Collection photos and illustration status share one data source across homepage, creations and gallery; scroll reveals progressively enhance visible SSR content and respect reduced motion.
- Stage-one photographs are illustrative assets; appointment requests use the supplied telephone until persistent submission is configured, avoiding simulated saves.
- Outfit advice uses a same-origin validated streaming server endpoint with server-only AI Gateway helpers; a service-only circuit breaker persists access blocks without storing visitor descriptions.
- Password recovery restores browser sessions through getSession and a synchronous auth-state listener with loading, timeout and retry states, so refresh and late session restoration cannot leave the form inaccessible.
- Homepage photo rotation lives in a dedicated presentation component with manual selection, pause and reduced-motion support, keeping the original uploaded photographs intact.
- Public reads and published photo links use only the publishable key with build-time VITE_ fallbacks, so external hosts without server secrets keep working.

- Shared photo-show timing pauses outside the viewport, on manual navigation and for reduced motion; the runway and atelier reuse its controls to keep interactions consistent.
- Public editorial reveals are progressive enhancements in the site shell; existing photographs remain the visual source and full-photo dialogs preserve uncropped inspection.
