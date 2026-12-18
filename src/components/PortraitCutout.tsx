import { useEffect, useState } from 'react';

interface PortraitCutoutProps {
  src: string;
  alt: string;
  monogram: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Isolates the studio portrait subject from its neutral backdrop using
 * perimeter flood-fill + soft edge feathering and subtle editorial duotone grading
 * so the real photograph integrates seamlessly onto the architectural grid.
 */
export function PortraitCutout({
  src,
  alt,
  monogram,
  className = '',
  imgClassName = 'w-full max-w-[440px] max-h-[540px]',
}: PortraitCutoutProps) {
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const maxWidth = 760;
        const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        // Sample perimeter studio background color from top/side corners
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let samples = 0;
        const samplePoints = [
          [4, 4],
          [w - 5, 4],
          [Math.floor(w * 0.25), 4],
          [Math.floor(w * 0.75), 4],
          [4, Math.floor(h * 0.3)],
          [w - 5, Math.floor(h * 0.3)],
        ];
        for (const [sx, sy] of samplePoints) {
          const idx = (sy * w + sx) * 4;
          sumR += data[idx];
          sumG += data[idx + 1];
          sumB += data[idx + 2];
          samples++;
        }
        const bgR = sumR / samples;
        const bgG = sumG / samples;
        const bgB = sumB / samples;

        const total = w * h;
        const visited = new Uint8Array(total);
        const isBg = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isStudioWallPixel = (pixelIdx: number) => {
          const i = pixelIdx * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);
          const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
          // Protect dark hair/suit, white shirt highlights if reached, and warm skin tones
          return lum > 105 && chroma < 24 && dist < 56;
        };

        // Seed BFS from top, left, and right borders (and bottom outer corners)
        for (let x = 0; x < w; x++) {
          const topIdx = x;
          if (!visited[topIdx] && isStudioWallPixel(topIdx)) {
            visited[topIdx] = 1;
            isBg[topIdx] = 1;
            queue[tail++] = topIdx;
          }
        }
        for (let y = 0; y < h; y++) {
          const leftIdx = y * w;
          if (!visited[leftIdx] && isStudioWallPixel(leftIdx)) {
            visited[leftIdx] = 1;
            isBg[leftIdx] = 1;
            queue[tail++] = leftIdx;
          }
          const rightIdx = y * w + (w - 1);
          if (!visited[rightIdx] && isStudioWallPixel(rightIdx)) {
            visited[rightIdx] = 1;
            isBg[rightIdx] = 1;
            queue[tail++] = rightIdx;
          }
        }

        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = (curr - cx) / w;

          const neighbors = [
            cx > 0 ? curr - 1 : -1,
            cx < w - 1 ? curr + 1 : -1,
            cy > 0 ? curr - w : -1,
            cy < h - 1 ? curr + w : -1,
          ];

          for (const n of neighbors) {
            if (n >= 0 && !visited[n]) {
              visited[n] = 1;
              if (isStudioWallPixel(n)) {
                isBg[n] = 1;
                queue[tail++] = n;
              }
            }
          }
        }

        // Apply alpha removal + 1px edge feathering + crisp editorial warm-monochrome contrast
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const p = y * w + x;
            const i = p * 4;

            if (isBg[p]) {
              data[i + 3] = 0;
              continue;
            }

            // Soft feathering on pixels adjacent to removed background
            let bgNeighbors = 0;
            if (x > 0 && isBg[p - 1]) bgNeighbors++;
            if (x < w - 1 && isBg[p + 1]) bgNeighbors++;
            if (y > 0 && isBg[p - w]) bgNeighbors++;
            if (y < h - 1 && isBg[p + w]) bgNeighbors++;

            if (bgNeighbors > 0) {
              data[i + 3] = bgNeighbors >= 2 ? 110 : 195;
            }

            // Editorial warm-monochrome studio contrast (matching screenshot aesthetic)
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            // S-curve contrast boost
            const norm = lum / 255;
            const contrasted =
              norm < 0.5
                ? 2 * norm * norm
                : 1 - Math.pow(-2 * norm + 2, 2) / 2;
            const c = Math.max(0, Math.min(255, contrasted * 255));

            data[i] = Math.min(255, c * 0.98);
            data[i + 1] = Math.min(255, c * 0.99);
            data[i + 2] = Math.min(255, c * 0.88);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const url = canvas.toDataURL('image/png');
        if (!cancelled) {
          setProcessedUrl(url);
        }
      } catch {
        // Keep fallback to original image
      }
    };

    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (failed) {
    return (
      <div className="flex aspect-[4/5] w-full max-w-[400px] items-center justify-center rounded-lg border border-[#0f572a]/20 dark:border-[#86efac]/20 bg-[#e5f5eb] dark:bg-[#1a221d]">
        <span className="font-display text-6xl font-extrabold text-[#0f572a] dark:text-[#86efac]">
          {monogram}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative flex items-end justify-center ${className}`}>
      <img
        src={processedUrl ?? src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${imgClassName} object-contain object-bottom select-none transition-opacity duration-300 ${
          processedUrl ? 'opacity-100' : 'opacity-90 grayscale contrast-125'
        }`}
      />
    </div>
  );
}
