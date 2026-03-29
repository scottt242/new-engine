import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";
import { ApartmentFootprint, ApartmentRoom, PanoramaNode } from "../../src/components/ModelViewer/types";

interface ToolbarProps {
  selected: ApartmentFootprint | null;
  hovered: ApartmentFootprint | null;
  sidebarVisible: boolean;
  isFullScreen: boolean;
  selectedRoom: { room: ApartmentRoom; node: PanoramaNode } | null;
  handleFullscreen: () => void;
  toggleSidebar?: () => void; // New prop for toggling sidebar
  prevFrame: () => void;
  nextFrame: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  selected,
  hovered,
//   sidebarVisible,
  isFullScreen,
  selectedRoom,
  handleFullscreen,
//   toggleSidebar,
  prevFrame,
  nextFrame,
}) => {
  return (
    <div
      className="flex flex-row  transform  h-[65px] w-full px-5"
      style={{ cursor: "default" }}
    >
      <div className="w-full h-full flex flex-row justify-between">
        <div className="relative flex flex-row justify-between items-center gap-2 shadow-xl p-2 bg-[#ffffffa1] backdrop-blur-md rounded-full h-full">
          <div className="bg-white rounded-full flex items-center justify-center shadow-md min-w-[14rem] px-4 py-2 h-full">
            {selectedRoom
              ? selectedRoom.node.label
              : selected
              ? `Apartment ${selected.name} • Floor ${selected.floor}`
              : hovered
              ? `Apartment ${hovered.name} • Floor ${hovered.floor}`
              : "Select apartment"}
          </div>
        </div>
        
        <div className="relative flex flex-row justify-between items-center gap-3 p-2 shadow-xl bg-[#ffffffa1] backdrop-blur-md rounded-full h-full">
          {/* Left Section (Rotation Controls) */}
          {!selectedRoom && (
            <div className="bg-white rounded-full p-2 flex items-center space-x-3 shadow-md h-full ml-auto">
              <button
                onClick={prevFrame}
                className="p-2 rounded-full pointer-events-auto hover:bg-gray-100 transition-colors"
                aria-label="Rotate Left"
              >
                <ChevronLeft size={25} />
              </button>
              <div className="text-lg">360°</div>
              <button
                onClick={nextFrame}
                className="p-2 rounded-full pointer-events-auto hover:bg-gray-100 transition-colors"
                aria-label="Rotate Right"
              >
                <ChevronRight size={25} />
              </button>
            </div>
          )}
          
          {/* Right Section (Toolbar Buttons) */}
          <div className="flex items-center space-x-2 h-full">
            {/* Toggle Sidebar Button */}
            {/* <button
              onClick={toggleSidebar}
              className="bg-white rounded-full p-2 flex items-center justify-center shadow-md h-full aspect-square hover:bg-gray-100 transition-colors pointer-events-auto"
              aria-label={sidebarVisible ? "Hide info" : "Show info"}
            >
              {sidebarVisible ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button> */}
            
            {/* Fullscreen Toggle Button */}
            <button
              onClick={handleFullscreen}
              className="bg-white rounded-full p-2 flex items-center justify-center shadow-md h-full aspect-square hover:bg-gray-100 transition-colors pointer-events-auto"
              aria-label={isFullScreen ? "Exit fullscreen" : "Enter fullscreen"}
            >
              {isFullScreen ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};