import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const RAW_DIR = path.join(ROOT_DIR, 'raw-assets');
const PUBLIC_MEDIA_DIR = path.join(ROOT_DIR, 'public', 'media');
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'config', 'generatedMediaManifest.json');

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.jfif', '.png', '.webp']);
const VIDEO_EXTS = new Set(['.mp4', '.mov', '.m4v']);

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

function naturalCompare(a, b) {
  return path.basename(a).localeCompare(path.basename(b), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function walkFiles(dir) {
  const results = [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...(await walkFiles(fullPath)));
      } else if (entry.isFile()) {
        results.push(fullPath);
      }
    }
  } catch {
    // Directory might not exist yet
  }
  return results;
}

function getFfmpegExe() {
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return 'ffmpeg';
  } catch {
    try {
      const pyOut = execFileSync(
        'python',
        ['-c', 'import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())'],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      ).trim();
      return pyOut || null;
    } catch {
      return null;
    }
  }
}

async function optimizePhotoSet(files, outDir, prefix) {
  await ensureDir(outDir);
  let totalBefore = 0;
  let totalAfter = 0;
  const items = [];

  for (let i = 0; i < files.length; i += 1) {
    const srcPath = files[i];
    const stat = await fs.stat(srcPath);
    totalBefore += stat.size;

    const padded = String(i + 1).padStart(2, '0');
    const name800 = `${prefix}-${padded}-800.webp`;
    const name1600 = `${prefix}-${padded}-1600.webp`;
    const out800 = path.join(outDir, name800);
    const out1600 = path.join(outDir, name1600);

    // .rotate() honors EXIF orientation and sharp strips EXIF metadata by default
    await sharp(srcPath)
      .rotate()
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 81, effort: 5 })
      .toFile(out800);

    const info1600 = await sharp(srcPath)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 81, effort: 5 })
      .toFile(out1600);

    const stat800 = await fs.stat(out800);
    const stat1600 = await fs.stat(out1600);
    totalAfter += stat800.size + stat1600.size;

    items.push({
      id: `${prefix}-${padded}`,
      sourceFile: path.relative(ROOT_DIR, srcPath).replace(/\\/g, '/'),
      src800: `/media/gallery/${prefix === 'interior' ? 'interior' : 'amenities'}/${name800}`,
      src1600: `/media/gallery/${prefix === 'interior' ? 'interior' : 'amenities'}/${name1600}`,
      width: info1600.width,
      height: info1600.height,
      beforeBytes: stat.size,
      afterBytes: stat800.size + stat1600.size,
    });
  }

  return { items, totalBefore, totalAfter };
}

async function optimizeTour360(files, outDir) {
  await ensureDir(outDir);
  let totalBefore = 0;
  let totalAfter = 0;
  const scenes = [];

  const orderMap = ['entrance', 'bedroom', 'balcony', 'bathroom'];
  const sorted = [...files].sort((a, b) => {
    const sa = path.basename(a, path.extname(a)).toLowerCase();
    const sb = path.basename(b, path.extname(b)).toLowerCase();
    const ia = orderMap.indexOf(sa);
    const ib = orderMap.indexOf(sb);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return naturalCompare(a, b);
  });

  for (const srcPath of sorted) {
    const stat = await fs.stat(srcPath);
    totalBefore += stat.size;

    const slug = path
      .basename(srcPath, path.extname(srcPath))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');

    const panoName = `${slug}-4096.webp`;
    const thumbName = `${slug}-thumb.webp`;
    const outPano = path.join(outDir, panoName);
    const outThumb = path.join(outDir, thumbName);

    const panoInfo = await sharp(srcPath)
      .rotate()
      .resize({ width: 4096, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(outPano);

    await sharp(srcPath)
      .rotate()
      .resize({ width: 360, withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(outThumb);

    const statPano = await fs.stat(outPano);
    const statThumb = await fs.stat(outThumb);
    totalAfter += statPano.size + statThumb.size;

    scenes.push({
      id: slug,
      sourceFile: path.relative(ROOT_DIR, srcPath).replace(/\\/g, '/'),
      panorama: `/media/tour-360/${panoName}`,
      thumbnail: `/media/tour-360/${thumbName}`,
      width: panoInfo.width,
      height: panoInfo.height,
      beforeBytes: stat.size,
      afterBytes: statPano.size + statThumb.size,
    });
  }

  return { scenes, totalBefore, totalAfter };
}

async function syncVideoAsset(srcPath, destPath, ffmpegExe) {
  if (!srcPath) return { available: false, beforeBytes: 0, afterBytes: 0 };
  const srcStat = await fs.stat(srcPath);
  if (srcStat.size === 0) return { available: false, beforeBytes: 0, afterBytes: 0 };

  await ensureDir(path.dirname(destPath));
  let alreadySynced = false;
  try {
    const destStat = await fs.stat(destPath);
    if (destStat.size > 0 && destStat.size < 80 * 1024 * 1024) {
      alreadySynced = true;
    }
  } catch {
    // File does not exist yet
  }

  if (!alreadySynced) {
    if (ffmpegExe) {
      execFileSync(
        ffmpegExe,
        [
          '-y',
          '-i',
          srcPath,
          '-c:v',
          'libx264',
          '-preset',
          'medium',
          '-crf',
          '24',
          '-maxrate',
          '3500k',
          '-bufsize',
          '7000k',
          '-pix_fmt',
          'yuv420p',
          '-c:a',
          'aac',
          '-b:a',
          '128k',
          '-movflags',
          '+faststart',
          destPath,
        ],
        { stdio: 'inherit' }
      );
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }

  const finalStat = await fs.stat(destPath);
  return {
    available: finalStat.size > 0,
    beforeBytes: srcStat.size,
    afterBytes: finalStat.size,
  };
}

async function main() {
  const allRawFiles = await walkFiles(RAW_DIR);
  if (allRawFiles.length === 0) {
    console.error(`No raw assets found in ${RAW_DIR}`);
    process.exit(1);
  }

  const interiorFiles = allRawFiles
    .filter((f) => {
      const rel = path.relative(RAW_DIR, f).toLowerCase();
      return IMAGE_EXTS.has(path.extname(f).toLowerCase()) && rel.includes('interior');
    })
    .sort(naturalCompare);

  const amenityFiles = allRawFiles
    .filter((f) => {
      const rel = path.relative(RAW_DIR, f).toLowerCase();
      return IMAGE_EXTS.has(path.extname(f).toLowerCase()) && rel.includes('amenidad');
    })
    .sort(naturalCompare);

  const tour360Files = allRawFiles
    .filter((f) => {
      const rel = path.relative(RAW_DIR, f).toLowerCase();
      return (
        IMAGE_EXTS.has(path.extname(f).toLowerCase()) &&
        (rel.includes('tour360') || rel.includes('360'))
      );
    })
    .sort(naturalCompare);

  const videoFiles = allRawFiles.filter((f) => VIDEO_EXTS.has(path.extname(f).toLowerCase()));
  const esVideoSrc = videoFiles.find((f) => /esp|es\.mp4|video-es/i.test(path.basename(f)));
  const enVideoSrc = videoFiles.find((f) => /ing|en\.mp4|video-en|eng/i.test(path.basename(f)));

  console.log('\nOptimizing The Gallery Condos media assets...');

  const interiorResult = await optimizePhotoSet(
    interiorFiles,
    path.join(PUBLIC_MEDIA_DIR, 'gallery', 'interior'),
    'interior'
  );

  const amenitiesResult = await optimizePhotoSet(
    amenityFiles,
    path.join(PUBLIC_MEDIA_DIR, 'gallery', 'amenities'),
    'amenity'
  );

  const tour360Result = await optimizeTour360(
    tour360Files,
    path.join(PUBLIC_MEDIA_DIR, 'tour-360')
  );

  const videoOutDir = path.join(PUBLIC_MEDIA_DIR, 'video');
  await ensureDir(videoOutDir);

  let posterBefore = 0;
  let posterAfter = 0;
  const posterEsSrc = interiorFiles[0];
  const posterEnSrc = amenityFiles[12] || amenityFiles[0] || interiorFiles[0];

  if (posterEsSrc) {
    const outPosterEs = path.join(videoOutDir, 'poster-es.webp');
    await sharp(posterEsSrc)
      .rotate()
      .resize({ width: 1280, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPosterEs);
    posterAfter += (await fs.stat(outPosterEs)).size;
  }

  if (posterEnSrc) {
    const outPosterEn = path.join(videoOutDir, 'poster-en.webp');
    await sharp(posterEnSrc)
      .rotate()
      .resize({ width: 1280, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPosterEn);
    posterAfter += (await fs.stat(outPosterEn)).size;
  }

  const ffmpegExe = getFfmpegExe();
  const videoEsOut = path.join(videoOutDir, 'video-es.mp4');
  const videoEnOut = path.join(videoOutDir, 'video-en.mp4');

  const esSync = await syncVideoAsset(esVideoSrc, videoEsOut, ffmpegExe);
  // Also recognize manually placed video-en.mp4 inside public/media/video/
  let enSync = await syncVideoAsset(enVideoSrc, videoEnOut, ffmpegExe);
  if (!enSync.available) {
    try {
      const existingEn = await fs.stat(videoEnOut);
      if (existingEn.size > 0) {
        enSync = { available: true, beforeBytes: existingEn.size, afterBytes: existingEn.size };
      }
    } catch {
      // English video not uploaded yet
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    ffmpegUsed: Boolean(ffmpegExe),
    interior: interiorResult.items,
    amenities: amenitiesResult.items,
    tour360: tour360Result.scenes,
    videos: {
      es: {
        src: '/media/video/video-es.mp4',
        poster: '/media/video/poster-es.webp',
        available: esSync.available,
        bytes: esSync.afterBytes,
      },
      en: {
        src: '/media/video/video-en.mp4',
        poster: '/media/video/poster-en.webp',
        available: enSync.available,
        bytes: enSync.afterBytes,
      },
    },
  };

  await ensureDir(path.dirname(MANIFEST_PATH));
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');

  const imageBefore =
    interiorResult.totalBefore + amenitiesResult.totalBefore + tour360Result.totalBefore + posterBefore;
  const imageAfter =
    interiorResult.totalAfter + amenitiesResult.totalAfter + tour360Result.totalAfter + posterAfter;
  const savedPct = imageBefore > 0 ? (((imageBefore - imageAfter) / imageBefore) * 100).toFixed(1) : '0.0';

  console.log('\n====================================================================');
  console.log('MEDIA OPTIMIZATION SUMMARY (sharp WebP)');
  console.log('====================================================================');
  console.table([
    {
      Category: 'Studio Interior (800w + 1600w)',
      Sources: interiorFiles.length,
      Before: formatBytes(interiorResult.totalBefore),
      After: formatBytes(interiorResult.totalAfter),
      Saved: `${(((interiorResult.totalBefore - interiorResult.totalAfter) / Math.max(1, interiorResult.totalBefore)) * 100).toFixed(1)}%`,
    },
    {
      Category: 'Condo Amenities (800w + 1600w)',
      Sources: amenityFiles.length,
      Before: formatBytes(amenitiesResult.totalBefore),
      After: formatBytes(amenitiesResult.totalAfter),
      Saved: `${(((amenitiesResult.totalBefore - amenitiesResult.totalAfter) / Math.max(1, amenitiesResult.totalBefore)) * 100).toFixed(1)}%`,
    },
    {
      Category: 'Tour 360° Equirectangular (4096w + thumb)',
      Sources: tour360Files.length,
      Before: formatBytes(tour360Result.totalBefore),
      After: formatBytes(tour360Result.totalAfter),
      Saved: `${(((tour360Result.totalBefore - tour360Result.totalAfter) / Math.max(1, tour360Result.totalBefore)) * 100).toFixed(1)}%`,
    },
    {
      Category: 'Video WebP Posters',
      Sources: 2,
      Before: '—',
      After: formatBytes(posterAfter),
      Saved: '—',
    },
    {
      Category: 'TOTAL IMAGES',
      Sources: interiorFiles.length + amenityFiles.length + tour360Files.length,
      Before: formatBytes(imageBefore),
      After: formatBytes(imageAfter),
      Saved: `${savedPct}%`,
    },
  ]);
  console.log(
    `Video ES: ${esSync.available ? `READY (${formatBytes(esSync.afterBytes)})` : 'MISSING'} | Video EN: ${enSync.available ? `READY (${formatBytes(enSync.afterBytes)})` : 'PENDING UPLOAD'}`
  );
  console.log(`Manifest written to ${path.relative(ROOT_DIR, MANIFEST_PATH)}\n`);
}

main().catch((err) => {
  console.error('Error optimizing media:', err);
  process.exit(1);
});
