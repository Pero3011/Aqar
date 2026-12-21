import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Maximize2,
  Minus,
  MoveHorizontal,
  Plus,
  Rotate3d,
  RotateCcw,
} from "lucide-react";

// === PHOTO SPHERE VIEWER START: Imports ===
import { Viewer } from "@photo-sphere-viewer/core";
import "@photo-sphere-viewer/core/index.css";
// === PHOTO SPHERE VIEWER END: Imports ===

function Gallery({ images = [], panoramaImage = "", panoramaAlt = "" }) {
  // --- Gallery state --------------------------------------------------------
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const tourViewerRef = useRef(null);

  // === PHOTO SPHERE VIEWER START: Refs ===
  const psvContainerRef = useRef(null);
  const psvInstanceRef = useRef(null);
  // === PHOTO SPHERE VIEWER END: Refs ===

  const hasImages = images.length > 0;

  // Derive a safe index instead of syncing state in an effect. If a parent
  // later swaps in a property with fewer photos, we simply fall back to the
  // first image rather than reading past the end of the array.
  const safeImageIndex = hasImages
    ? Math.min(activeImageIndex, images.length - 1)
    : 0;

  const activeImage = hasImages ? images[safeImageIndex] : null;

  // --- Gallery handlers -----------------------------------------------------
  const handleSelectImage = (index) => {
    setActiveImageIndex(index);
  };

  // === PHOTO SPHERE VIEWER START: Initialization & Lifecycle ===
  useEffect(() => {
    if (!psvContainerRef.current || !panoramaImage) {
      psvInstanceRef.current = null;
      return;
    }

    let cancelled = false;
    let viewer = null;

    // StrictMode runs effects twice in development. If the first Viewer starts
    // loading the panorama before cleanup, its destroy() aborts the shared
    // Three.js image request and the second Viewer never finishes loading.
    // Waiting one tick lets the first cleanup cancel creation instead.
    const creationTimer = setTimeout(() => {
      if (cancelled || !psvContainerRef.current) {
        return;
      }

      viewer = new Viewer({
        container: psvContainerRef.current,
        panorama: panoramaImage,
        caption: panoramaAlt || "",
        navbar: false,
        defaultZoomLvl: 50,
        mousewheelCtrlKey: false,
        // Prevents strict aspect-ratio errors if a test image isn't exact 2:1
        panoData: (img) => ({
          fullWidth: img.width,
          fullHeight: Math.round(img.width / 2),
          croppedWidth: img.width,
          croppedHeight: img.height,
          croppedX: 0,
          croppedY: Math.round((img.width / 2 - img.height) / 2),
        }),
      });

      psvInstanceRef.current = viewer;
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(creationTimer);

      if (viewer) {
        psvInstanceRef.current = null;
        viewer.destroy();
      }
    };
  }, [panoramaImage, panoramaAlt]);
  // === PHOTO SPHERE VIEWER END: Initialization & Lifecycle ===

  // === PHOTO SPHERE VIEWER START: Custom Control Handlers ===
  const handleZoomIn = () => {
    const viewer = psvInstanceRef.current;
    if (!viewer) return;

    const currentZoom = viewer.getZoomLevel();
    viewer.zoom(Math.min(currentZoom + 20, 100));
  };

  const handleZoomOut = () => {
    const viewer = psvInstanceRef.current;
    if (!viewer) return;

    const currentZoom = viewer.getZoomLevel();
    viewer.zoom(Math.max(currentZoom - 20, 0));
  };

  const handleResetTour = () => {
    const viewer = psvInstanceRef.current;
    if (!viewer) return;

    viewer.animate({
      yaw: 0,
      pitch: 0,
      zoom: 50,
      speed: "2rpm",
    });
  };
  // === PHOTO SPHERE VIEWER END: Custom Control Handlers ===

  const handleToggleFullscreen = () => {
    const viewer = tourViewerRef.current;

    if (!viewer) {
      return;
    }

    if (!document.fullscreenElement) {
      viewer.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const tourViewerClassName =
    "relative h-[320px] touch-none select-none overflow-hidden rounded-xl bg-slate-800 sm:h-[420px] [&:fullscreen]:h-screen [&:fullscreen]:rounded-none";

  return (
    <section aria-label="Property photos and virtual tour" className="w-full">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        {/* Main photo */}
        <div className="group relative h-75 w-full overflow-hidden rounded-xl bg-[#E7E8EB] sm:h-105 lg:h-125">
          {activeImage ? (
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-subText">
              No photos available for this property yet.
            </div>
          )}

          {/* Soft gradient keeps the badges readable on bright photos. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/40 via-transparent to-transparent"
          />

          {/* Virtual tour badge */}
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-md">
            <Rotate3d size={14} className="text-[#FFDEAB]" />
            Virtual Tour
          </span>

          {/* Photo counter */}
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary/85 px-3 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-md">
            <Camera size={14} />
            {safeImageIndex + 1} / {images.length}
          </span>
        </div>

        {/* Thumbnails */}
        <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
          {images.map((image, index) => {
            const isActive = index === safeImageIndex;

            // The active thumbnail gets a visible gold border; the rest stay
            // dimmed until hovered so the selected photo stands out.
            const thumbnailClassName = `relative aspect-16/10 overflow-hidden rounded-lg border-2 bg-[#E7E8EB] transition-all ${
              isActive
                ? "border-secondary opacity-100 shadow-md"
                : "border-transparent opacity-70 hover:opacity-100"
            }`;

            return (
              <button
                key={image.src}
                type="button"
                aria-label={`Show photo ${index + 1} of ${images.length}`}
                aria-pressed={isActive}
                onClick={() => handleSelectImage(index)}
                className={thumbnailClassName}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>

        {/* 3D virtual tour card */}
        <div className="mt-6 overflow-hidden rounded-2xl bg-[#0F172A] p-4 text-white shadow-xl sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDEAB]">
                Immersive Walkthrough
              </p>
              <h2 className="mt-1 text-xl font-semibold sm:text-2xl">
                3D Virtual Tour
              </h2>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
              <Rotate3d size={16} className="text-[#FFDEAB]" />
              Interactive 360° Panoramic Experience
            </div>
          </div>

          {/* Keep the instruction outside the canvas so it never covers photo pixels. */}
          <div className="mt-4 mb-3 inline-flex items-center gap-2 text-xs font-medium text-slate-300">
            <MoveHorizontal size={16} className="text-[#FFDEAB]" />
            Drag to explore 360°
          </div>

          {/* Interactive panorama viewer */}
          <div
            ref={tourViewerRef}
            role="application"
            aria-label="Interactive 360 degree virtual tour"
            className={tourViewerClassName}
          >
            {/* === PHOTO SPHERE VIEWER START: Canvas Mount Container === */}
            <div
              ref={psvContainerRef}
              aria-label={panoramaAlt || "360 degree panorama preview"}
              className="absolute inset-0 h-full w-full"
            />
            {/* === PHOTO SPHERE VIEWER END: Canvas Mount Container === */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-primary/60 via-transparent to-primary/20"
            />

            {!panoramaImage && (
              <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center text-sm font-medium text-slate-300">
                The 360° tour preview is not available for this property yet.
              </div>
            )}

            {/* Floating controls */}
            <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-lg border border-white/10 bg-slate-950/75 p-1 shadow-lg backdrop-blur-md">
              <button
                type="button"
                aria-label="Zoom in"
                title="Zoom in"
                onClick={handleZoomIn}
                className="rounded-md p-2 text-white transition-colors hover:bg-white/10"
              >
                <Plus size={18} />
              </button>

              <button
                type="button"
                aria-label="Zoom out"
                title="Zoom out"
                onClick={handleZoomOut}
                className="rounded-md p-2 text-white transition-colors hover:bg-white/10"
              >
                <Minus size={18} />
              </button>

              <button
                type="button"
                aria-label="Reset view"
                title="Reset view"
                onClick={handleResetTour}
                className="rounded-md p-2 text-white transition-colors hover:bg-white/10"
              >
                <RotateCcw size={18} />
              </button>

              <button
                type="button"
                aria-label="Toggle fullscreen"
                title="Toggle fullscreen"
                onClick={handleToggleFullscreen}
                className="rounded-md p-2 text-[#FFDEAB] transition-colors hover:bg-white/10"
              >
                <Maximize2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
