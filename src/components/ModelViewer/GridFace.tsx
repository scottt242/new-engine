import React, { useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { Euler, Vector3 } from "three";

// Types
type Vector3Like = [number, number, number] | Vector3;
type EulerLike = [number, number, number] | Euler;
type ApartmentFootprint = {
  faceIdx: number;
  cellIdx: number;
};

function GridFace({
  rotation,
  position,
  faceIdx,
  onApartmentSelected
}: {
  rotation: EulerLike;
  position: Vector3Like;
  faceIdx: number;
  onApartmentSelected: (footprint: ApartmentFootprint) => void;
}) {
  const handleCellClick = useCallback(
    (cellIdx: number) => {
      onApartmentSelected({ faceIdx, cellIdx });
    },
    [faceIdx, onApartmentSelected]
  );
  return (
    <mesh rotation={rotation} position={position}>
      <planeGeometry args={[2.88, 1.92]} />
      <meshStandardMaterial color="transparent" transparent opacity={0} />
      <Html distanceFactor={1.25} transform occlude>
        <div
          style={{
            width: "288px",
            height: "192px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(4, 1fr)",
            pointerEvents: "auto"
          }}
        >
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              style={{
                border: "2px solid black",
                background: "#ef4444",
                width: "96px",
                height: "100px",
                opacity: 1,
                cursor: "pointer"
              }}
              onClick={() => handleCellClick(i)}
            />
          ))}
        </div>
      </Html>
    </mesh>
  );
}

export default function BuildingView({
  imageUrl,
  onApartmentSelected
}: {
  imageUrl: string;
  onApartmentSelected: (footprint: ApartmentFootprint) => void;
}) {
    const halfX = 2.88 / 2; // 1.44
  const halfY = 1.92 / 2; // 0.96
  const faces = [
    { position: [0, 0, halfX], rotation: [0, 0, 0] },             // Front
    { position: [0, 0, -halfX], rotation: [0, Math.PI, 0] },       // Back
    { position: [halfX, 0, 0], rotation: [0, Math.PI / 2, 0] },    // Right
    { position: [-halfX, 0, 0], rotation: [0, -Math.PI / 2, 0] },  // Left
    { position: [0, halfY, 0], rotation: [-Math.PI / 2, 0, 0] },   // Top
    { position: [0, -halfY, 0], rotation: [Math.PI / 2, 0, 0] },   // Bottom
  ];


  return (
    <div style={{ position: "relative", width: "900px", height: "600px" }}>
      <img
        src={imageUrl}
        alt="Building"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "900px",
          height: "600px",
          objectFit: "contain",
          pointerEvents: "none",
          zIndex: 1
        }}
        draggable={false}
      />
      <Canvas
        camera={{ position: [3, 3, 6], fov: 55 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "900px",
          height: "600px",
          background: "transparent",
          zIndex: 2,
          pointerEvents: "auto"
        }}
        gl={{ alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 10]} intensity={0.8} />
        <mesh>
          <boxGeometry args={[2.88, 1.92, 2.88]} />
          <meshStandardMaterial color="transparent" transparent opacity={0} wireframe />
        </mesh>
        {faces.map((face, faceIdx) => (
          <GridFace
            key={faceIdx}
            position={face.position as Vector3Like}
            rotation={face.rotation as EulerLike}
            faceIdx={faceIdx}
            onApartmentSelected={onApartmentSelected}
          />
        ))}
        <OrbitControls maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  );
}
