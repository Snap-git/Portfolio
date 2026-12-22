# SENZA media

The route is `/project/senza`. Edit the narrative and ordering in `SenzaProject.tsx`.
The nine visible chapters retain their historical anchors so existing links still work.
Wearable studies live with form exploration in chapter 3. The removed physical prototype is excluded.

- `manifest.ts` lists each published WebP with its intrinsic dimensions, alternate text and chapter anchor. The homepage and project share the hero URL in `hero.ts`.
- The three refined sheets are in `public/senza/product/sketches`. Update the dimensions on Sketch if replacing a scan.
- Keep the seven V2 screens in `public/senza/ui`. Screen uses the exported name and the prefix in uiBase. Check the natural height if changing the review image.
- The screen-based prototype uses `public/senza/hci-demo.mp4` and `hci-demo-poster.jpg`. Preserve the aspect ratio, native controls and inline playback. Provide captions for any spoken audio.

Check the desktop and phone layouts with `npx playwright test tests/senza.spec.ts`.
