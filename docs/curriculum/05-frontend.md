# Lesson 05: Frontend, static assets, and the send UI

**Layer:** Frontend · **Estimated time:** 6 hours (the biggest build so far) · **Tag when done:** `lesson-05`

## Milestone
A phone-friendly page where you pick a display and send a note by drawing, typing or uploading a photo, then see it in the recent-notes list.

## Prerequisites
- Lessons 02–04

## Concepts
| Concept | In one line |
|---|---|
| Static assets | The `assets` config serves a `public/` folder from the same Worker, so the page and the API share one origin. |
| `run_worker_first` | Lets your code run before assets are served, which you'll need for auth in Lesson 08. Get to know it now. |
| `<canvas>` | Pointer events → `ctx.lineTo` → `canvas.toBlob("image/png")`. |
| Display-sized output | Render text and photos onto a canvas at the display's resolution (for example 800×480), so the server stores exactly what the frame will show. |
| `fetch` + `FormData` | Send a `Blob` and fields as `multipart/form-data`; read the JSON errors you designed in Lesson 02. |
| Progressive enhancement | Semantic HTML, then CSS, then JS. Show clear loading and error states. |
| PWA basics | A `manifest.webmanifest` and icons so the page can be added to a phone's home screen. |

## Steps
- [ ] Add `"assets": { "directory": "public", "binding": "ASSETS" }` to the config, create `public/index.html`, and confirm it loads at `/`.
- [ ] Lay out the page: a display picker (filled from `GET /api/displays`), three tabs (Draw / Type / Photo), a Send button, and a recent-notes list.
- [ ] **Draw tab:** a canvas sized to the display's aspect ratio, pointer events (so mouse and touch both work), Clear and Undo, and a black-and-white palette for e-ink.
- [ ] **Type tab:** a textarea rendered onto a canvas, with word wrap and a font size that fits the text.
- [ ] **Photo tab:** `<input type="file" accept="image/*" capture>` → draw onto a canvas cropped and scaled to the display → convert to grayscale.
- [ ] All three tabs end the same way: `canvas.toBlob()` → `FormData` → `POST /api/notes`.
- [ ] Show a spinner while sending, a success message, and any API error message as is.
- [ ] Recent notes: thumbnails from `GET /api/notes/:id/image`.
- [ ] Add `manifest.webmanifest` and icons, then test on your phone over the deployed URL.

## Done when
- [ ] You can send all three kinds of note from your phone
- [ ] Errors from the API show up in the UI, with no silent failures
- [ ] The page works without horizontal scrolling at a 375 px width
- [ ] No frameworks and no build step: plain HTML, CSS and JS

## Stretch
- Dithering (Floyd–Steinberg) for photos, so they look good on a 1-bit or 4-gray display.
- A live preview of exactly what the display will show.

## Quiz topics
Same-origin benefits · `run_worker_first` · Pointer vs mouse/touch events · why the browser does the rendering · `FormData` uploads

## Wrap up
Write your notes in `docs/lessons/05-frontend.md` and add a screenshot to the README. Commit, then run `git tag lesson-05 && git push --tags`.
