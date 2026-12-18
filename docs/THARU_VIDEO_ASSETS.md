# Tharu Lehenga Showcase Assets

The homepage showcase uses three separate public assets:

- `scroll-lehenga.mp4`: silent, fast-start, seek-optimized H.264 MP4
- `tharu-music.mp3`: original soundtrack extracted from the Flow source MP4
- `poster.webp`: lightweight first-frame or approved poster image

## Prepare locally

Place the original Flow MP4 at `source/tharu-lehenga.mp4` and run:

```sh
mkdir -p output/tharu-lehenga

ffmpeg -i source/tharu-lehenga.mp4 \
  -map 0:v:0 -an -c:v libx264 -preset medium -crf 20 \
  -pix_fmt yuv420p -movflags +faststart -g 12 -keyint_min 12 \
  -sc_threshold 0 output/tharu-lehenga/scroll-lehenga.mp4

ffmpeg -i source/tharu-lehenga.mp4 \
  -vn -map 0:a:0 -codec:a libmp3lame -q:a 2 \
  output/tharu-lehenga/tharu-music.mp3

ffmpeg -i source/tharu-lehenga.mp4 -frames:v 1 \
  -vf "scale='min(1600,iw)':-2" -c:v libwebp -quality 85 \
  output/tharu-lehenga/poster.webp
```

The MP4 uses frequent keyframes (`-g 12`) and fast-start metadata. Use the encoded file as the scroll asset; do not enable embedded audio in it.

## Upload

Authorized admins can upload all three files in **Admin → Tharu Showcase**. Uploading stores files at:

- `products/tharu-lehenga/scroll-lehenga.mp4`
- `products/tharu-lehenga/tharu-music.mp3`
- `products/tharu-lehenga/poster.webp`

Alternatively, upload them manually in Supabase Storage and paste their public URLs into the same admin page. Enable **Enable scroll showcase** and save.

## Configuration

The URLs are stored in the `tharuLehenga` shop configuration:

```json
{
  "enabled": true,
  "videoUrl": "https://<project>.supabase.co/storage/v1/object/public/shop-media/products/tharu-lehenga/scroll-lehenga.mp4",
  "musicUrl": "https://<project>.supabase.co/storage/v1/object/public/shop-media/products/tharu-lehenga/tharu-music.mp3",
  "posterUrl": "https://<project>.supabase.co/storage/v1/object/public/shop-media/products/tharu-lehenga/poster.webp",
  "heightVh": 250
}
```
