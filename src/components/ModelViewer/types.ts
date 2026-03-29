export type Building = {
  id: string;
  name: string;
  floors: FloorData[];
};

export enum NeighborState {
  linked = "linked",
  edge = "edge",
  foreign = "foreign",
}

export interface Point {
  x: number;
  y: number;
}

export interface PanoramaNode {
  id: string;
  x: number;
  y: number;
  label: string;
  panoramaUrl: string;
  initialRotation: {
    longitude: number;
    latitude: number;
  };
}

export interface ApartmentFootprint {
  id: string;
  name: string;
  outline: Point[];
  holes?: Point[][];
  floor: number;
  rooms: ApartmentRoom[];
  area: number;
  topdownImageUrl?: string;
  available?: boolean; // new property
}

export interface ApartmentRoom {
  id: string;
  name: string;
  type: string;
  size: number;
  floor: number;
  windowCount: number;
  hasBalcony: boolean;
  amenities?: string[];
  description?: string;
  imageUrl?: string;
  panoramaNode: PanoramaNode[];
}

export interface FloorData {
  id: string;
  name: string;
  height: number;
  floorIndex: number;
  apartments: ApartmentFootprint[];
}

export type CubeRotationData = {
  rotationY: number; // Current rotation angle (0-360 degrees)
  frameIndex: number; // Current frame index (0 to frameCount - 1)
  isRotating: boolean; // True during rotation/dragging
  opacity: number; // Opacity during interaction
  nextFrame: () => void; // Rotate to next frame
  prevFrame: () => void; // Rotate to previous frame
  handleDragStart: (e: React.MouseEvent) => void;
  handleDragMove: (e: React.MouseEvent) => void;
  handleDragEnd: () => void;
  normalizedRotation: number; // rotationY / 360 (0 to 1)
};
