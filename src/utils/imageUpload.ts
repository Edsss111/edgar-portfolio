/**
 * Reads an image file, downscales it to a sensible portrait size and returns a
 * data URL. Downscaling keeps the string small enough to persist in
 * localStorage so the photo is retained across page reloads.
 */
export const readAndResizeImage = (
  file: File,
  maxSize = 640,
  quality = 0.9
): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (JPG, PNG or WebP).'));
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Could not read that file.'));

    reader.onload = () => {
      const src = reader.result as string;
      const img = new Image();

      img.onerror = () => reject(new Error('That image could not be loaded.'));

      img.onload = () => {
        const { width, height } = img;
        const scale = Math.min(1, maxSize / Math.max(width, height));
        const w = Math.round(width * scale);
        const h = Math.round(height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          // Fall back to the original data URL if canvas is unavailable
          resolve(src);
          return;
        }

        // White backdrop so transparent PNG cut-outs export cleanly
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        try {
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch {
          resolve(src);
        }
      };

      img.src = src;
    };

    reader.readAsDataURL(file);
  });

/** Rough byte size of a data URL, used to warn before hitting storage limits. */
export const approxDataUrlKb = (dataUrl: string): number =>
  Math.round((dataUrl.length * 3) / 4 / 1024);
