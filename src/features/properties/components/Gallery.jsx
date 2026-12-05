import { useRef, useState } from "react";
import {
  Camera,
  Maximize2,
  Minus,
  MoveHorizontal,
  Plus,
  Rotate3d,
  RotateCcw,
} from "lucide-react";

// Keep the tour inside sane limits so users cannot zoom into a blurry
// image or drag the panorama completely out of view.
const MIN_ZOOM = 1;
const MAX_ZOOM = 1.8;
const MAX_PAN_PERCENT = 45;

function clamp(value, min, max) {
  if (value < min) {
    return min;
  }

  if (value > max) {
    return max;
  }

  return value;
}

function Gallery({ images = [], panoramaImage = "", panoramaAlt = "" }) {
  // --- Gallery state --------------------------------------------------------
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // --- 360 tour state -------------------------------------------------------
  const [zoom, setZoom] = useState(1);
  const [panPercent, setPanPercent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, pan: 0 });
  const [hasInteracted, setHasInteracted] = useState(false);

  const tourViewerRef = useRef(null);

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

  // --- 360 tour handlers ----------------------------------------------------
  const markTourAsExplored = () => {
    // The "drag to explore" hint should disappear after the first interaction,
    // otherwise it sits on top of the panorama forever.
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  const handleDragStart = (event) => {
    // Only react to the primary (left) mouse button.
    if (event.button !== 0) {
      return;
    }

    markTourAsExplored();
    setIsDragging(true);
    setDragStart({ x: event.clientX, pan: panPercent });

    // Pointer capture keeps the drag alive even if the cursor leaves the box.
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handleDragMove = (event) => {
    if (!isDragging) {
      return;
    }

    const viewer = tourViewerRef.current;

    if (!viewer) {
      return;
    }

    const viewerWidth = viewer.clientWidth || 1;
    const distanceX = event.clientX - dragStart.x;

    // Convert pixel movement into a percentage of the viewer width so the
    // panning feels the same on desktop and mobile.
    const panDelta = (distanceX / viewerWidth) * 100;
    const nextPan = clamp(
      dragStart.pan + panDelta,
      -MAX_PAN_PERCENT,
      MAX_PAN_PERCENT,
    );

    setPanPercent(nextPan);
  };

  const handleDragEnd = (event) => {
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleZoomIn = () => {
    markTourAsExplored();

    const nextZoom = clamp(
      Number((zoom + 0.15).toFixed(2)),
      MIN_ZOOM,
      MAX_ZOOM,
    );

    setZoom(nextZoom);
  };

  const handleZoomOut = () => {
    markTourAsExplored();

    const nextZoom = clamp(
      Number((zoom - 0.15).toFixed(2)),
      MIN_ZOOM,
      MAX_ZOOM,
    );

    setZoom(nextZoom);

    // When fully zoomed out there is nothing left to pan, so recenter.
    if (nextZoom === MIN_ZOOM) {
      setPanPercent(0);
    }
  };

  const handleResetTour = () => {
    markTourAsExplored();
    setZoom(MIN_ZOOM);
    setPanPercent(0);
  };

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

  // The panorama is a CSS background so we can pan it by moving its position
  // instead of loading a heavy 3D library.
  const panoramaStyle = {
    backgroundImage: panoramaImage ? `url("${panoramaImage}")` : undefined,
    backgroundPosition: `${50 + panPercent}% center`,
    transform: `scale(${zoom})`,
  };

  const tourViewerClassName = `relative mt-5 h-[320px] touch-none select-none overflow-hidden rounded-xl bg-slate-800 sm:h-[420px] [&:fullscreen]:h-screen [&:fullscreen]:rounded-none ${
    isDragging ? "cursor-grabbing" : "cursor-grab"
  }`;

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

          {/* Interactive panorama viewer */}
          <div
            ref={tourViewerRef}
            role="application"
            aria-label="Interactive 360 degree virtual tour"
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
            className={tourViewerClassName}
          >
            <div
              role="img"
              aria-label={panoramaAlt || "360 degree panorama preview"}
              className="absolute inset-0 bg-cover bg-center transition-transform duration-150 ease-out"
              style={panoramaStyle}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-primary/20"
            />

            {!panoramaImage && (
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-medium text-slate-300">
                The 360° tour preview is not available for this property yet.
              </div>
            )}

            {/* Centered drag hint */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300"
              style={{ opacity: hasInteracted ? 0 : 1 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white shadow-xl backdrop-blur-md">
                <MoveHorizontal size={18} className="text-[#FFDEAB]" />
                Drag to explore 360°
              </span>
            </div>

            {/* Floating controls. Stop pointer events here so pressing a
                button does not also start a panorama drag. */}
            <div
              onPointerDown={(event) => event.stopPropagation()}
              className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg border border-white/10 bg-slate-950/75 p-1 shadow-lg backdrop-blur-md"
            >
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
