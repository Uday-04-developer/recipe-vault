import React, { useRef, useState, useCallback, useEffect } from "react";
import { Image as ImageIcon, Upload, Camera, Link2 } from "lucide-react";
import { toast } from "react-toastify";
import { RECIPE_GALLERY_IMAGES } from "@/data/recipeGalleryImages.js";
import { fileToResizedDataUrl, isValidRecipeImageRef } from "@/lib/imageUtils.js";
import { cn } from "@/lib/utils.js";
import { unsplashSrcSet } from "@/lib/imageUtils.js";

const TABS = [
  { id: "gallery", label: "Gallery", Icon: ImageIcon },
  { id: "upload", label: "Upload", Icon: Upload },
  { id: "camera", label: "Camera", Icon: Camera },
  { id: "link", label: "Link", Icon: Link2 },
];

const MAX_FILE_BYTES = 18 * 1024 * 1024;

export default function RecipeImageInput({ value, onChange, error }) {
  const [tab, setTab] = useState("gallery");
  const [linkDraft, setLinkDraft] = useState("");
  const fileRef = useRef(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    if (tab === "link" && value && /^https?:\/\//i.test(value)) {
      setLinkDraft(value);
    }
  }, [tab, value]);

  const applyLink = useCallback(() => {
    const trimmed = linkDraft.trim();
    if (!trimmed) {
      toast.info("Paste an image URL first");
      return;
    }
    if (!isValidRecipeImageRef(trimmed)) {
      toast.error("Enter a valid http(s) image URL");
      return;
    }
    onChange(trimmed);
    toast.success("Image link applied");
  }, [linkDraft, onChange]);

  const onPickFile = async (fileList) => {
    const file = fileList?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      toast.error("Image must be under 18MB");
      return;
    }
    try {
      const dataUrl = await fileToResizedDataUrl(file);
      onChange(dataUrl);
      toast.success("Image ready");
    } catch {
      toast.error("Could not process this image. Try another file.");
    }
  };

  const handleFileChange = (e) => {
    onPickFile(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onPickFile(e.dataTransfer.files);
  };

  return (
    <div className="w-full text-left space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Image source">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all min-h-11 border",
              tab === id
                ? "bg-purple-600/40 border-purple-400/60 text-white shadow-lg"
                : "bg-black/40 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      {tab === "gallery" && (
        <div
          className="rounded-2xl border border-white/15 bg-black/30 p-3 sm:p-4"
          role="tabpanel"
        >
          <p className="text-xs text-gray-300 mb-3">
            Tap a photo to use it as your recipe cover.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[min(280px,50vh)] overflow-y-auto pr-1">
            {RECIPE_GALLERY_IMAGES.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Use gallery image ${index + 1}`}
                aria-pressed={value === src}
                onClick={() => {
                  onChange(src);
                  toast.success("Gallery image selected");
                }}
                className={cn(
                  "relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400",
                  value === src
                    ? "border-purple-400 ring-2 ring-purple-500/50 scale-[1.02]"
                    : "border-transparent hover:border-white/30"
                )}
              >
                <img
                  src={src}
                  srcSet={unsplashSrcSet(src, [200, 400, 800])}
                  sizes="(min-width: 640px) 200px, 45vw"
                  width="400"
                  height="300"
                  alt={`Gallery recipe photo ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === "upload" && (
        <div
          role="tabpanel"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="rounded-2xl border border-dashed border-purple-500/40 bg-black/30 p-6 sm:p-8 text-center"
        >
          <input
            ref={fileRef}
            id="recipe-image-upload"
            type="file"
            accept="image/*"
            aria-label="Upload a recipe image"
            className="sr-only"
            onChange={handleFileChange}
          />
          <Upload className="w-10 h-10 mx-auto text-purple-300 mb-3" aria-hidden />
          <p className="text-white font-medium mb-1">Drop an image here or browse</p>
          <p className="text-xs text-gray-300 mb-4">JPEG, PNG, WebP — resized automatically</p>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="rounded-xl bg-linear-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 min-h-11"
          >
            Choose file
          </button>
        </div>
      )}

      {tab === "camera" && (
        <div role="tabpanel" className="rounded-2xl border border-white/15 bg-black/30 p-6 text-center">
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            aria-label="Take a recipe photo"
            className="sr-only"
            onChange={handleFileChange}
          />
          <Camera className="w-10 h-10 mx-auto text-purple-300 mb-3" aria-hidden />
          <p className="text-white font-medium mb-1">Take a photo</p>
          <p className="text-xs text-gray-300 mb-4">
            On phones opens the camera; on desktop use Upload instead.
          </p>
          <button
            type="button"
            onClick={() => cameraRef.current?.click()}
            className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 min-h-11"
          >
            Open camera
          </button>
        </div>
      )}

      {tab === "link" && (
        <div role="tabpanel" className="space-y-3">
          <label htmlFor="recipe-image-url" className="sr-only">Image URL</label>
          <input
            id="recipe-image-url"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="https://example.com/your-photo.jpg"
            value={linkDraft}
            onChange={(e) => setLinkDraft(e.target.value)}
            className="w-full p-4 bg-black/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 text-sm sm:text-base"
          />
          <button
            type="button"
            onClick={applyLink}
            className="w-full sm:w-auto rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/15 min-h-11"
          >
            Use this URL
          </button>
        </div>
      )}

      {value ? (
        <div className="rounded-2xl overflow-hidden border border-white/20 bg-black/40 p-3">
          <p className="text-xs text-gray-300 mb-2">Preview</p>
          <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden">
            <img
              src={value}
              srcSet={unsplashSrcSet(value)}
              sizes="(min-width: 768px) 800px, 100vw"
              width="800"
              height="480"
              alt="Recipe cover preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/800x480/1a1a1a/888888?text=Preview+error";
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            className="mt-3 min-h-11 text-sm text-red-300 hover:text-red-200 underline-offset-2 hover:underline"
          >
            Remove image
          </button>
        </div>
      ) : null}

      {error ? (
        <p className="text-red-400 text-sm" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
