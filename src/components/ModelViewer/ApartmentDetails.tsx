import React, { useId, useState } from "react";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { ApartmentFootprint, ApartmentRoom, PanoramaNode } from "./types";

export function ApartmentDetails({
  footprint,
  nodeAngleFov,
  selectedRoom,
  onBack,
  onSelectRoom,
}: {
  footprint: ApartmentFootprint;
  nodeAngleFov: number | null;
  selectedRoom: { room: ApartmentRoom; node: PanoramaNode } | null;
  onBack: () => void;
  onSelectRoom: (room: ApartmentRoom, node: PanoramaNode) => void;
}): JSX.Element {
  const { name, area, floor, rooms, topdownImageUrl } = footprint;

  const nodes = rooms
    .flatMap((room) => room.panoramaNode)
    .filter((n): n is PanoramaNode => Boolean(n));

  const getRoomByNode = (node: PanoramaNode) =>
    rooms.find((room) => room.panoramaNode.some((rn) => rn.id === node.id))!;

  const activeRoom = selectedRoom?.room;

  return (
    <div className="bg-[#ffffffa1] backdrop-blur-md rounded-2xl w-full h-full p-4 flex flex-col pointer-events-auto shadow-xl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <button
            onClick={onBack}
            className="p-2 bg-white rounded-full hover:bg-gray-300 shadow-xl"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-2xl font-semibold">{name}</h2>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="font-light">Available</span>
        </div>
      </div>

      {/* Info Grid */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {[
          ["Area", `${area.toFixed(2)}㎡`],
          ["Floor", floor],
          ["Rooms", rooms.length],
        ].map(([label, value]) => (
          <div
            key={label}
            className="bg-white shadow-xl p-2 rounded-xl text-center"
          >
            <p className="text-sm text-gray-500">{label}</p>
            <p className="font-medium">{value}</p>
          </div>
        ))}
      </div>

      {/* Footprint & Nodes */}
      <div className="relative my-4 bg-white rounded-xl overflow-hidden shadow-xl border-8 border-white">
        <img
          src={topdownImageUrl}
          alt="Apartment footprint"
          className="w-full object-cover bg-gray-100 rounded-lg"
        />

        {nodes.map((node) => {
          const room = getRoomByNode(node);
          const isActive = activeRoom?.id === room.id;
          return (
            <div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              title={node.label}

              onClick={() => onSelectRoom(room, node)}
            >
              {/* Pulsing effect behind marker */}
              <div className="relative w-full h-full">
                {isActive && (
                  <span className="absolute w-6  h-6 flex justify-center items-center -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="w-full h-full rounded-full bg-blue-500 opacity-80 animate-ping duration-2000" />
                  </span>
                )}

                {/* FOV cone */}
                {isActive && (
                  <FovCone
                    nodeAngleFov={nodeAngleFov}
                    outerRadius={24} // half of your 64×64 container
                    innerRadius={isActive ? 4 : 3} // exactly your node’s radius
                  />
                )}

                {/* Circle marker */}
                <div className="relative flex justify-center items-center drop-shadow-lg">
                  <div
                    className={clsx(
                      // size of the outer ring
                      "w-6 h-6",
                      // make it a ring (transparent fill + colored border)
                      "rounded-full bg-transparent border-4",
                      // border color (you can swap for white or whatever)
                      isActive ? "border-blue-500" : "border-white",
                      // center the inner dot
                      "flex items-center justify-center"
                    )}
                  >
                    <div
                      className={clsx(
                        // size of the inner dot
                        "w-3 h-3",
                        // solid fill
                      isActive ? "bg-blue-500" : "bg-white",
                        "rounded-full"
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <p className="w-full text-center mt-2 text-sm text-gray-500">
          Click on node to view panorama
        </p>
      </div>

      {/* Room List */}
      <div className="flex-1 flex flex-col min-h-0 bg-white shadow-lg rounded-xl py-4 pl-4">
        <ul className="flex-1 overflow-y-auto space-y-1 custom-scrollbar">
          {rooms.map((room, idx) => (
            <li key={room.id} className="flex flex-col pr-2">
              <div className="flex items-center mb-1">
                <p className="font-semibold text-lg">{room.name}</p>
                {room.hasBalcony && (
                  <span className="pl-2 text-sm text-blue-500">• Balcony</span>
                )}
              </div>
              {room.amenities?.length && (
                <p className="text-xs text-gray-600 mb-2">
                  <span className="font-medium">Amenities:</span>{" "}
                  {room.amenities.join(", ")}
                </p>
              )}
              {room.description && (
                <p className="text-sm text-gray-700 mb-4">{room.description}</p>
              )}
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-xl border border-blue-300 capitalize">
                  {room.type}
                </span>
                <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-xl border border-blue-300">
                  Floor {room.floor}
                </span>
                <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-xl border border-blue-300">
                  {room.size.toFixed(1)}㎡
                </span>
                <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-xl border border-blue-300">
                  {room.windowCount} window{room.windowCount !== 1 && "s"}
                </span>
              </div>
              {idx < rooms.length - 1 && (
                <hr className="border-t border-gray-200 my-2" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}



interface FovConeProps {
  nodeAngleFov: number | null; // in radians
  outerRadius: number; // px (e.g. 32)
  innerRadius: number; // px (e.g. 4)
  color?: string; // optional RGBA string
}

export function FovCone({
  nodeAngleFov,
  outerRadius,
  innerRadius,
  color = "rgba(0, 0, 0, 0.5)",
}: FovConeProps) {
  const size = outerRadius * 2;
  var angleDeg;
  if (nodeAngleFov) {
  angleDeg = (nodeAngleFov * 180) / -Math.PI;
  }
  const id = useId();
  const clipId = `wedge-clip-${id}`;
  const maskId = `inner-mask-${id}`;

  // Shallower, wider cone: apex moved lower in SVG
  const apexY = size * 0.4; // 40% down from top

  // Define wedge triangle path: apex at (center, apexY), base at bottom corners
  const wedgePath = `M ${size / 2},${apexY} L 0,${size} L ${size},${size} Z`;

  return (
    angleDeg ? 
    <svg
      width={size}
      height={size}
      className="absolute top-1/2 left-1/2 pointer-events-none"
      style={{ transform: `translate(-50%, -50%) rotate(${angleDeg + 90}deg)` }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={wedgePath} />
        </clipPath>
        <mask id={maskId}>
          {/* white = visible, black = masked out */}
          <rect width="100%" height="100%" fill="white" />
          {/* mask out inner circle fully */}
          <circle
            cx={outerRadius}
            cy={outerRadius}
            r={innerRadius}
            fill="black"
          />
        </mask>
      </defs>

      <g clipPath={`url(#${clipId})`} mask={`url(#${maskId})`}>
        {/* draw full outer circle, clipped to wedge and masked inner circle */}
        <circle
          cx={outerRadius}
          cy={outerRadius}
          r={outerRadius}
          fill={color}
        />
      </g>
    </svg> : null
  );
}
