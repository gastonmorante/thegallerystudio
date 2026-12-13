# Asset Sync & Media Classification Report

**Source Google Drive Folder:** `https://drive.google.com/drive/folders/1G3ZcJDSfUnRe7G8I0dvgyEvAxpohxdVN?usp=sharing`  
**Local Raw Staging Directory:** `raw-assets/` (originals preserved untouched)

---

## 1. Sync & Optimization Summary

| Category | Source | Count | Optimization / Status |
| :--- | :--- | :---: | :--- |
| **1. Studio Interior Photos** | Google Drive (`raw-assets/Interior/1.jfif` – `18.jfif`) | 18 | `43.16 MB` → `1.89 MB` (`800w` + `1600w` WebP, `-95.6%`) |
| **2. Condo Amenities Photos** | Google Drive (`a1`–`a14`) + `fotos nuevas/` (`a15`–`a27`) | 27 | `61.64 MB` → `3.73 MB` (`800w` + `1600w` WebP, `-94.0%`) |
| **3. Virtual Tour 360°** | Drive `Tour 360.rtf` (CloudPano `4VcIYLESR`) | 1 link | Embedded CloudPano 360° Tour (`https://app.cloudpano.com/tours/4VcIYLESR`) |
| **4a. Video (Español)** | Google Drive (`The Gallery Youtube Esp Subtitulado.mp4`) | 1 | `171.86 MB` → **`38.08 MB`** (`1080p H.264 + AAC +faststart`, `public/media/video/video-es.mp4`) |
| **4b. Video (English)** | Google Drive (`The Gallery Youtube ing Subtitulado.mp4`) | 1 | `171.86 MB` → **`38.20 MB`** (`1080p H.264 + AAC +faststart`, `public/media/video/video-en.mp4`) |

---

## 2. GitHub & Render.com Compatibility

- All 45 gallery photographs (`90` WebP files totaling `5.62 MB` + `177.2 KB` video posters) and both compressed videos (`38.08 MB` and `38.20 MB`) are tracked directly in Git and deployed automatically on Render.com.
- Uncompressed originals (`raw-assets/`, `fotos nuevas/`) remain excluded via `.gitignore`.
