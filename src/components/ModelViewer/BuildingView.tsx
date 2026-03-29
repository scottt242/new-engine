import React, {  useCallback, useRef, useEffect } from "react";
import { ApartmentFootprint, Building, CubeRotationData } from "./types";
import { Overlay3D } from "./Overlay";

export type BuildingViewProps = {
  building: Building;
  getFrameUrl?: (idx: number) => string;
  hovered: ApartmentFootprint | null;
  selected: ApartmentFootprint | null;
  setSelected: React.Dispatch<React.SetStateAction<ApartmentFootprint | null>>;
  setHovered: React.Dispatch<React.SetStateAction<ApartmentFootprint | null>>;
  cubeRotationData: CubeRotationData;
};

// Replace the BuildingView return statement in BuildingView.tsx:

export const BuildingView = ({
  building,
  hovered,
  selected,
  setHovered,
  setSelected,
  cubeRotationData,
  getFrameUrl = (idx) => `/frames_webp/frame_${idx + 1}.webp`,
}: BuildingViewProps) => {
  const rotateCursor = `url(/cursors/help.cur) 0 0, auto`;
  const totalFrames = 120;
  const { isImageCached } = useProgressiveImagePreload(
    getFrameUrl,
    cubeRotationData.frameIndex,
    totalFrames,
    60
  );

  const handleApartmentClick = useCallback(
    (apartment: ApartmentFootprint) => {
      setSelected(apartment);
    },
    [setSelected]
  );

  const handleApartmentHover = useCallback(
    (apartment: ApartmentFootprint | null) => {
      if (apartment) {
        setHovered(apartment);
      } else {
        setHovered(null);
      }
    },
    [setHovered]
  );
  
  const currentFrameUrl = getFrameUrl(cubeRotationData.frameIndex);

  return (
    <div
      className="relative flex justify-center items-center w-full pointer-events-auto aspect-[16/9] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform scale-90 sm:scale-100 md:scale-110 lg:scale-125 xl:scale-150"
      style={{ cursor: hovered ? "default" : rotateCursor }}
      onMouseDown={cubeRotationData.handleDragStart}
      onMouseMove={cubeRotationData.handleDragMove}
      onMouseUp={cubeRotationData.handleDragEnd}
      onMouseLeave={cubeRotationData.handleDragEnd}
    >
      <img
        src={currentFrameUrl}
        alt={`Frame ${cubeRotationData.frameIndex}`}
        className="absolute h-full w-full object-contain brightness-150"
        draggable={false}
      />
      <Overlay3D
        floorsData={building.floors}
        rotationDeg={cubeRotationData.rotationY + 41}
        onApartmentHover={handleApartmentHover}
        onApartmentClick={handleApartmentClick}
        cellSize={0.60}
        tiltDeg={12}
        fovDeg={10}
        xOffset={-1.5}
        yOffset={1.8}
        zOffset={-1.2}
        gridWidth={3}
        gridHeight={16}
      />
    </div>
  );
};
export const useProgressiveImagePreload = (
  getFrameUrl: (idx: number) => string,
  currentFrame: number,
  totalFrames: number,
  preloadRange: number = 60 // How many frames ahead/behind to preload
) => {
  const imageCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingQueue = useRef<Set<number>>(new Set());

  const preloadImage = useCallback(
    (frameIndex: number): Promise<void> => {
      if (
        imageCache.current.has(frameIndex) ||
        loadingQueue.current.has(frameIndex)
      ) {
        return Promise.resolve();
      }

      loadingQueue.current.add(frameIndex);

      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          imageCache.current.set(frameIndex, img);
          loadingQueue.current.delete(frameIndex);
          resolve();
        };
        img.onerror = (error) => {
          loadingQueue.current.delete(frameIndex);
          reject(error);
        };
        img.src = getFrameUrl(frameIndex);
      });
    },
    [getFrameUrl]
  );

  const preloadFrameRange = useCallback(
    (centerFrame: number) => {
      const framesToLoad: number[] = [];

      // Add frames in order of priority (current frame first, then expanding outward)
      framesToLoad.push(centerFrame);

      for (let offset = 1; offset <= preloadRange; offset++) {
        const nextFrame = (centerFrame + offset) % totalFrames;
        const prevFrame = (centerFrame - offset + totalFrames) % totalFrames;

        framesToLoad.push(nextFrame, prevFrame);
      }

      const uniqueFrames = Array.from(new Set(framesToLoad));
      uniqueFrames.forEach((frame) => {
        preloadImage(frame).catch((error) => {
          console.warn(`Failed to preload frame ${frame}:`, error);
        });
      });
    },
    [preloadImage, preloadRange, totalFrames]
  );

  useEffect(() => {
    preloadFrameRange(currentFrame);
  }, [currentFrame, preloadFrameRange]);

  return {
    isImageCached: (frameIndex: number) => imageCache.current.has(frameIndex),
    getCachedImage: (frameIndex: number) => imageCache.current.get(frameIndex),
    preloadImage,
  };
};
