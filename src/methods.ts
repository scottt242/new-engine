import { useCallback, useEffect, useRef, useState } from "react";
import { CubeRotationData } from "./components/ModelViewer/types";

export function useCubeRotation(
  frameCount: number,
  dragSpeed: number = 0.5
): CubeRotationData {
  const [rotationY, setRotationY] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const [opacity, setOpacity] = useState(0.3);
  const stepAngle = 360 / frameCount;
  const frameIndex = Math.round(rotationY / stepAngle) % frameCount;
  const timeoutRef = useRef<number>();

  const normalizedRotation = rotationY / 360;

  const updateRotationState = useCallback(() => {
    if (!isRotating) {
      setIsRotating(true);
      setOpacity(0);
    }
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setIsRotating(false);
      setOpacity(0.3);
    }, 300);
  }, [isRotating]);

  const nextFrame = useCallback(() => {
    setRotationY((r) => (r + stepAngle) % 360);
    updateRotationState();
  }, [stepAngle, updateRotationState]);

  const prevFrame = useCallback(() => {
    setRotationY((r) => (r - stepAngle + 360) % 360);
    updateRotationState();
  }, [stepAngle, updateRotationState]);

  // Drag logic
  const [isDragging, setIsDragging] = useState(false);
  const lastXRef = useRef(0);

  const handleDragStart = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      lastXRef.current = e.clientX;
      updateRotationState();
    },
    [updateRotationState]
  );

  const handleDragMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      setRotationY((r) => (r + deltaX * dragSpeed + 360) % 360);
      updateRotationState();
    },
    [isDragging, dragSpeed, updateRotationState]
  );

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    setRotationY((r) => Math.round(r / stepAngle) * stepAngle);
  }, [stepAngle]);

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  return {
    rotationY,
    frameIndex,
    isRotating,
    opacity,
    nextFrame,
    prevFrame,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    normalizedRotation,
  };
}
