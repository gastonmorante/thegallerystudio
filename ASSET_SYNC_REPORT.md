# Asset Sync & Media Classification Report

**Source Google Drive Folder:** `https://drive.google.com/drive/folders/1G3ZcJDSfUnRe7G8I0dvgyEvAxpohxdVN?usp=sharing`  
**Local Raw Staging Directory:** `raw-assets/` (originals preserved untouched)

---

## 1. Sync Summary

All files published in the Google Drive folder were downloaded using `gdown --folder` into `raw-assets/`:

| Category | Source | Count | Status |
| :--- | :--- | :---: | :--- |
| **1. Studio Interior Photos** | Google Drive (`raw-assets/Interior/1.jfif` – `18.jfif`) | 18 | Downloaded & optimized (`800w` + `1600w` WebP) |
| **2. Condo Amenities Photos** | Google Drive (`raw-assets/Amenidades/a1.jfif` – `a14.jfif`) | 14 | Downloaded & optimized (`800w` + `1600w` WebP) |
| **3. Virtual Tour 360°** | Drive `Tour 360.rtf` (CloudPano `4VcIYLESR`) + Workspace `Fotos 360/*.jpg` (`raw-assets/Tour360/`) | 4 panoramas + 1 link | Synced & optimized (`4096w` WebP + thumbnails) + CloudPano embed fallback |
| **4a. Video (Español)** | Google Drive (`The Gallery Youtube Esp Subtitulado.mp4`, ~180 MB) | 1 | Downloaded & synced to `public/media/video/video-es.mp4` |
| **4b. Video (English)** | Google Drive (`The Gallery Youtube ing Subtitulado.mp4`, ~180 MB) | 1 | Downloaded & synced to `public/media/video/video-en.mp4` |

---

## 2. Notes on Web Streaming & Git

- Both `video-es.mp4` and `video-en.mp4` are ~172 MB each (`> 100 MB`), so `public/media/video/*.mp4` is excluded from Git pushes in `.gitignore` while remaining fully active in local/production `public/media/video/` builds.
- If `ffmpeg` is installed later, re-running `npm run optimize:media` automatically re-encodes with `-movflags +faststart`.
