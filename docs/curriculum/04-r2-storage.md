# Lesson 04: R2 storage for images

**Layer:** Storage · **Estimated time:** 3 hours · **Tag when done:** `lesson-04`

## Milestone
Notes can carry an image. Uploads go to R2, D1 keeps a pointer to each one, and the Worker serves the images back with correct caching headers.

## Prerequisites
- Lesson 03

## Concepts
| Concept | In one line |
|---|---|
| R2 | S3-compatible object storage with no egress fees, reached through a binding (`env.BLOBS`). |
| Keys | Object names like `notes/<id>.png`. The "folders" are just prefixes. |
| `put` / `get` / `head` / `delete` / `list` | The core operations. `put` accepts streams, `ArrayBuffer`s and strings. |
| `httpMetadata` | Stores the `contentType` (and more) with the object, so it can be served back correctly. |
| ETags and conditional requests | `If-None-Match` → `304 Not Modified` saves bandwidth. That matters a lot for a display on LTE-M. |
| D1 + R2 together | The database holds the metadata and the R2 key; R2 holds the bytes. If one write fails, don't leave the other half behind. |
| Limits | Check size and type **before** storing anything. |

## Steps
- [ ] `npx wrangler r2 bucket create inkpost`, then add the `r2_buckets` binding (`binding: "BLOBS"`) and add `BLOBS: R2Bucket` to `Env`.
- [ ] Add a migration giving `notes` the columns `r2_key`, `content_type` and `bytes`.
- [ ] Change `POST /api/notes` to accept `multipart/form-data` (`await req.formData()`) with a `file` field for photo and drawing notes.
- [ ] Validate the upload: only `image/png` or `image/jpeg`, at most 2 MB. Check the first bytes (the "magic number") as well as the claimed type.
- [ ] Order the writes: `put` to R2 first, then `INSERT` into D1. If the insert fails, `delete` the R2 object.
- [ ] Add `GET /api/notes/:id/image`: look up the key in D1, `get` it from R2, and return it with `content-type`, `etag` and `cache-control`.
- [ ] Support `If-None-Match` and return 304 when the ETag matches.
- [ ] Upload with `curl -F "file=@test.png" -F display=kitchen -F kind=photo …`, download it again, and compare the hashes with `shasum`.

## Done when
- [ ] The downloaded image is byte-for-byte identical to the upload
- [ ] A repeat request with the ETag gets a 304
- [ ] Oversized or wrong-type files get a 413 or 400, and nothing is written
- [ ] Deleting a note removes both the D1 row and the R2 object

## Stretch
- Add a cron job (preview of Lesson 12) that finds R2 objects with no D1 row.
- Read about R2 presigned URLs and write down when they'd be better than serving through the Worker.

## Quiz topics
Why bytes go in R2 and metadata in D1 · write ordering and cleanup · ETags and 304s · validating uploads

## Wrap up
Write your notes in `docs/lessons/04-r2-storage.md`, commit, then run `git tag lesson-04 && git push --tags`.
