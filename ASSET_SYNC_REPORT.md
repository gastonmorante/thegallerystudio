# Asset Sync & Media Classification Report

**Source Google Drive Folder:** `https://drive.google.com/drive/folders/1G3ZcJDSfUnRe7G8I0dvgyEvAxpohxdVN?usp=sharing`  
**Local Raw Staging Directory:** `raw-assets/` (originals preserved untouched)

---

## 1. Sync Summary

All files currently published in the Google Drive folder were downloaded successfully using `gdown --folder` into `raw-assets/`:

| Category | Source | Count | Status |
| :--- | :--- | :---: | :--- |
| **1. Studio Interior Photos** | Google Drive (`raw-assets/Interior/1.jfif` – `18.jfif`) | 18 | Downloaded & optimized (`800w` + `1600w` WebP) |
| **2. Condo Amenities Photos** | Google Drive (`raw-assets/Amenidades/a1.jfif` – `a14.jfif`) | 14 | Downloaded & optimized (`800w` + `1600w` WebP) |
| **3. Virtual Tour 360°** | Drive `Tour 360.rtf` (CloudPano `4VcIYLESR`) + Workspace `Fotos 360/*.jpg` (`raw-assets/Tour360/`) | 4 panoramas + 1 link | Synced & optimized (`4096w` WebP + thumbnails) + CloudPano embed fallback |
| **4a. Video (Español)** | Google Drive (`The Gallery Youtube Esp Subtitulado.mp4`, ~180 MB) | 1 | Downloaded & synced to `public/media/video/video-es.mp4` |
| **4b. Video (English)** | Google Drive / `videos finales/` | 0 | **Pending upload** (local Premiere temp stubs are `0 bytes` and not yet uploaded to Drive) |

---

## 2. How to Sync the English Video Once Uploaded

When the English video (`video-en.mp4` or any filename matching `*ing*.mp4` / `*eng*.mp4` / `video-en.mp4`) is uploaded to Google Drive:

1. Download or copy it into `raw-assets/` (or directly to `public/media/video/video-en.mp4`).
2. Re-run the media pipeline:
   ```bash
   npm run optimize:media
   ```
3. *(Optional, if `ffmpeg` is installed on your machine)* Re-encode for progressive web streaming (`+faststart`):
   ```bash
   ffmpeg -i raw-assets/video-en.mp4 -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 128k -movflags +faststart public/media/video/video-en.mp4
   ```
   *(Note: `ffmpeg` was not installed in this build environment, so `video-es.mp4` was copied verbatim and `optimize:media` will automatically apply `-movflags +faststart` whenever `ffmpeg` is available.)*
