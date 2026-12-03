# Asset Sync & Media Classification Report

**Source Google Drive Folder:** `https://drive.google.com/drive/folders/1G3ZcJDSfUnRe7G8I0dvgyEvAxpohxdVN?usp=sharing`  
**Local Raw Staging Directory:** `raw-assets/` (originals preserved untouched)

---

## 1. Sync & Optimization Summary

All files published in the Google Drive folder were downloaded using `gdown --folder` into `raw-assets/`:

| Category | Source | Count | Optimization / Status |
| :--- | :--- | :---: | :--- |
| **1. Studio Interior Photos** | Google Drive (`raw-assets/Interior/1.jfif` – `18.jfif`) | 18 | `43.16 MB` → `1.89 MB` (`800w` + `1600w` WebP) |
| **2. Condo Amenities Photos** | Google Drive (`raw-assets/Amenidades/a1.jfif` – `a14.jfif`) | 14 | `34.71 MB` → `1.63 MB` (`800w` + `1600w` WebP) |
| **3. Virtual Tour 360°** | Drive `Tour 360.rtf` (CloudPano `4VcIYLESR`) | 1 link | Embedded CloudPano 360° Tour (`https://app.cloudpano.com/tours/4VcIYLESR`) |
| **4a. Video (Español)** | Google Drive (`The Gallery Youtube Esp Subtitulado.mp4`) | 1 | `171.86 MB` → **`38.08 MB`** (`1080p H.264 + AAC +faststart`, `public/media/video/video-es.mp4`) |
| **4b. Video (English)** | Google Drive (`The Gallery Youtube ing Subtitulado.mp4`) | 1 | `171.86 MB` → **`38.20 MB`** (`1080p H.264 + AAC +faststart`, `public/media/video/video-en.mp4`) |

---

## 2. GitHub & Render.com Compatibility

- Both `video-es.mp4` (`38.08 MB`) and `video-en.mp4` (`38.20 MB`) are compressed under `50 MB` (`-crf 24 -maxrate 3500k -movflags +faststart`), so they are tracked directly in Git (`public/media/video/*.mp4`) and deployed automatically on Render.com without Git LFS or external storage.
