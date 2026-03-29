import { useCallback, useEffect, useRef, useState } from "react";
import Building from "../../entities/Building";
import { ApartmentFootprint, ApartmentRoom, PanoramaNode } from "../ModelViewer/types";
import { useCubeRotation } from "../../methods";
import { PanoramaView } from "../Panorama/PanoramaView";
import { Toolbar } from "../../Toolbar/Toolbar";
import { ApartmentDetails } from "../ModelViewer/ApartmentDetails";
import { ApartmentList } from "../ModelViewer/AppartmentList";
import { BuildingView } from "../ModelViewer/BuildingView";
import { SectionHeader } from "../Core/SectionHeader";

type EngineProps = {
  building: Building;
};

export function ShowcaseSection({ building }: EngineProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);

  // Sidebar visibility
  const [sidebarVisible, setSidebarVisible] = useState<boolean>(true);

  // Selection/hover state
  const [hovered, setHovered] = useState<ApartmentFootprint | null>(null);
  const [selected, setSelected] = useState<ApartmentFootprint | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<{
    room: ApartmentRoom;
    node: PanoramaNode;
  } | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [nodeAngleFov, setNodeAngleFov] = useState<number | null>(null);
  const cubeRotationData = useCubeRotation(120);

  // Fullscreen handler for left panel
  const handleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") cubeRotationData.nextFrame();
      if (e.key === "ArrowLeft") cubeRotationData.prevFrame();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cubeRotationData.nextFrame, cubeRotationData.prevFrame]);

  return (
    <section className="section-padding bg-gray-50 text-black py-16" ref={containerRef}>
      <SectionHeader
        eyebrow="Development companies trusted solution"
        title="Explore how our solution works"
      />
      <div className="my-20"></div>
      <div className="bg-gray-200 rounded-3xl p-2 overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-2 h-[600px]">

          {/* LEFT PANEL: BuildingView or Panorama */}
          <div className="lg:basis-2/3 bg-white rounded-2xl overflow-hidden relative flex flex-col">
            {/* Toolbar bar sits above the view */}

            <div className="flex-1 relative">
              <div className="absolute left-0 right-0 bottom-0 z-50">
                <Toolbar
                  selected={selected}
                  hovered={hovered}
                  sidebarVisible={sidebarVisible}
                  isFullScreen={isFullscreen}
                  selectedRoom={selectedRoom}
                  handleFullscreen={handleFullscreen}
                  prevFrame={cubeRotationData.prevFrame}
                  nextFrame={cubeRotationData.nextFrame}
                />
              </div>
              {selectedRoom ? (
                <PanoramaView
                  imageUrl={selectedRoom.node.panoramaUrl}
                  initialRotation={selectedRoom.node.initialRotation}
                  setNodeAngleFov={setNodeAngleFov}
                  className="w-full h-full"
                />
              ) : (
                
                <BuildingView
                  building={building}
                  hovered={hovered}
                  setHovered={setHovered}
                  selected={selected}
                  setSelected={setSelected}
                  cubeRotationData={cubeRotationData}
                />
              )}
              {/* Optional: back button (only panorama mode) */}
              {selectedRoom && (
                <div className="absolute top-4 left-4 z-20 pointer-events-auto">
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="px-4 py-2 bg-white/90 backdrop-blur rounded-lg shadow-lg hover:bg-white"
                  >
                    ← Back to Building
                  </button>
                </div>
              )}
            </div>
          </div>
          {/* RIGHT PANEL: Sidebar */}
          <div className="lg:basis-1/3 bg-white rounded-2xl overflow-hidden">
            <div className="h-full overflow-y-auto">
              {selected ? (
                <ApartmentDetails
                  footprint={selected}
                  nodeAngleFov={nodeAngleFov}
                  onBack={() => {
                    setSelected(null);
                    setSelectedRoom(null);
                  }}
                  selectedRoom={selectedRoom}
                  onSelectRoom={(room, node) =>
                    setSelectedRoom({ room: room, node: node })
                  }
                />
              ) : (
                <ApartmentList
                  hoveredAptId={hovered}
                  building={building}
                  setSelected={setSelected}
                  setHovered={setHovered}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
