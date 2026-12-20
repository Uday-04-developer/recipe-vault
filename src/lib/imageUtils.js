/**
 * Reads an image file, downscales if needed, returns JPEG data URL for storage in recipe.image.
 */
export function fileToResizedDataUrl(file, maxWidth = 1600, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file?.type?.startsWith("image/")) {
      reject(new Error("Not an image file"));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;
      if (width < 1 || height < 1) {
        reject(new Error("Invalid image dimensions"));
        return;
      }
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas not supported"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      try {
        resolve(canvas.toDataURL("image/jpeg", quality));
      } catch {
        reject(new Error("Could not encode image"));
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not load image"));
    };

    img.src = objectUrl;
  });
}

export function isValidRecipeImageRef(value) {
  if (!value || typeof value !== "string") return false;
  if (value.startsWith("data:image/")) return true;
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function unsplashSrcSet(src, widths = [400, 800, 1200]) {
  if (typeof src !== "string" || !src.includes("images.unsplash.com")) return undefined;
  try {
    return widths
      .map((w) => {
        const url = new URL(src);
        url.searchParams.set("w", String(w));
        return `${url.toString()} ${w}w`;
      })
      .join(", ");
  } catch {
    return undefined;
  }
}
