import { ApartmentRoom, Building, PanoramaNode } from "../src/components/ModelViewer/types";

const createRoomNodes = (): PanoramaNode[] => [
  // Entrance Area (Center)
  {
    id: "entrance-view",
    x: 85,
    y: 65,
    label: "Entrance View",
    panoramaUrl: "/panoramas/panorama_4.png",
    initialRotation: {
      longitude: Math.PI/2,
      latitude: 0,
    },
  },

  // Living Room (Left side)
  {
    id: "living-room-main",
    x: 20,
    y: 50,
    label: "Living Room Main View",
    panoramaUrl: "/panoramas/panorama_2.png",
    initialRotation: {
      longitude: 0,
      latitude: 0,
    },
  },

  // Kitchen (Right side)
  {
    id: "kitchen-view",
    x: 42,
    y: 20,
    label: "Kitchen Counter View",
    panoramaUrl: "/panoramas/panorama_1.png",
    initialRotation: {
      longitude: Math.PI,
      latitude: 0,
    },
  },

  // Hallway (Top center)
  {
    id: "hallway-view",
    x: 62,
    y: 65,
    label: "Hallway View",
    panoramaUrl: "/panoramas/panorama_3.png",
    initialRotation: {
      longitude: Math.PI,
      latitude: 0,
    },
  },

  // Bathroom (Bottom left)
  {
    id: "bathroom-view",
    x: 63,
    y: 31,
    label: "Bathroom View",
    panoramaUrl: "/panoramas/panorama_5.png",
    initialRotation: {
      longitude: Math.PI,
      latitude: 0,
    },
  },
];

const roomNodes = createRoomNodes();

const standardRooms: ApartmentRoom[] = [
  {
    id: "living-room",
    name: "Living Room",
    type: "living",
    size: 25,
    floor: 0,
    windowCount: 2,
    hasBalcony: true,
    amenities: ["AC", "Heating"],
    description: "Spacious living area with balcony access",
    panoramaNode: [roomNodes[1]], // Living Room node
  },
  {
    id: "kitchen",
    name: "Kitchen",
    type: "kitchen",
    size: 15,
    floor: 0,
    windowCount: 1,
    hasBalcony: false,
    amenities: ["Oven", "Dishwasher"],
    description: "Modern kitchen with island counter",
    panoramaNode: [roomNodes[2]], // Kitchen node
  },
  {
    id: "entrance",
    name: "Entrance",
    type: "entrance",
    size: 8,
    floor: 0,
    windowCount: 0,
    hasBalcony: false,
    description: "Main entryway with coat closet",
    panoramaNode: [roomNodes[0]], // Entrance node
  },
  {
    id: "hallway",
    name: "Main Hallway",
    type: "hallway",
    size: 12,
    floor: 0,
    windowCount: 0,
    hasBalcony: false,
    description: "Connects all main rooms",
    panoramaNode: [roomNodes[3]], // Hallway node
  },
  {
    id: "bathroom",
    name: "Bathroom",
    type: "bathroom",
    size: 10,
    floor: 0,
    windowCount: 1,
    hasBalcony: false,
    amenities: ["Shower", "Vanity"],
    description: "Full bathroom with modern fixtures",
    panoramaNode: [roomNodes[4]], // Bathroom node
  },
];

const commonImageUrl = `/apartment_footprint.png`;
const height = 0.48;

const apartmentBuilding: Building = {
  id: "building-1",
  name: "Apartment Building",
  floors: [
    // Ground Floor
    {
      id: "floor-0",
      name: "Ground Floor",
      floorIndex: 0,
      height: height * 1.58,
      apartments: [
        {
          id: "apt-0",
          name: "A-0",
          outline: [
            { x: 0, y: 0 },
            { x: 4, y: 0 },
            { x: 4, y: 5 },
            { x: 0, y: 5 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 0,
          topdownImageUrl: commonImageUrl,
        },
      ],
    },
    // Floor 2
    {
      id: "floor-1",
      name: "Floor 1",
      floorIndex: 1,
      height: height,
      apartments: [
        {
          id: "apt-1",
          name: "A-1",
          outline: [
            { x: 0, y: 0 },
            { x: 2.45, y: 0 },
            { x: 2.45, y: 2.1 },
            { x: 0, y: 2.1 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-2",
          name: "A-2",
          outline: [
            { x: 2.45, y: 0 },
            { x: 5.46, y: 0 },
            { x: 5.46, y: 4.27 },
            { x: 2.45, y: 4.27 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-3",
          name: "A-3",
          outline: [
            { x: 5.46, y: 0 },
            { x: 8, y: 0 },
            { x: 8, y: 1.6 },
            { x: 5.46, y: 1.6 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-4",
          name: "A-4",
          outline: [
            { x: 5.46, y: 1.6 },
            { x: 8, y: 1.6 },
            { x: 8, y: 6.18 },
            { x: 5.46, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-5",
          name: "A-5",
          outline: [
            { x: 2.9, y: 6.18 },
            { x: 8, y: 6.18 },
            { x: 8, y: 10 },
            { x: 2.9, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-6",
          name: "A-6",
          outline: [
            { x: 0, y: 6.18 },
            { x: 2.9, y: 6.18 },
            { x: 2.9, y: 10 },
            { x: 0, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-7",
          name: "A-7",
          outline: [
            { x: 0, y: 2.1 },
            { x: 2.45, y: 2.1 },
            { x: 2.25, y: 6.18 },
            { x: 0, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 1,
          topdownImageUrl: commonImageUrl,
        },
      ],
    },
    // Floor 3
    {
      id: "floor-2",
      name: "Floor 2",
      floorIndex: 2,
      height: height,
      apartments: [
        {
          id: "apt-8",
          name: "A-8",
          outline: [
            { x: 0, y: 0 },
            { x: 2.45, y: 0 },
            { x: 2.45, y: 2.1 },
            { x: 0, y: 2.1 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-9",
          name: "A-9",
          outline: [
            { x: 2.45, y: 0 },
            { x: 5.46, y: 0 },
            { x: 5.46, y: 4.27 },
            { x: 2.45, y: 4.27 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-10",
          name: "A-10",
          outline: [
            { x: 5.46, y: 0 },
            { x: 8, y: 0 },
            { x: 8, y: 1.6 },
            { x: 5.46, y: 1.6 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-11",
          name: "A-11",
          outline: [
            { x: 5.46, y: 1.6 },
            { x: 8, y: 1.6 },
            { x: 8, y: 6.18 },
            { x: 5.46, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-12",
          name: "A-12",
          outline: [
            { x: 2.9, y: 6.18 },
            { x: 8, y: 6.18 },
            { x: 8, y: 10 },
            { x: 2.9, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-13",
          name: "A-13",
          outline: [
            { x: 0, y: 6.18 },
            { x: 2.9, y: 6.18 },
            { x: 2.9, y: 10 },
            { x: 0, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-14",
          name: "A-14",
          outline: [
            { x: 0, y: 2.1 },
            { x: 2.45, y: 2.1 },
            { x: 2.25, y: 6.18 },
            { x: 0, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 2,
          topdownImageUrl: commonImageUrl,
        },
      ],
    },
    // Floor 4
    {
      id: "floor-3",
      name: "Floor 3",
      floorIndex: 3,
      height: height,
      apartments: [
        {
          id: "apt-15",
          name: "A-15",
          outline: [
            { x: 0, y: 0 },
            { x: 2.45, y: 0 },
            { x: 2.45, y: 2.1 },
            { x: 0, y: 2.1 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-16",
          name: "A-16",
          outline: [
            { x: 2.45, y: 0 },
            { x: 5.46, y: 0 },
            { x: 5.46, y: 4.27 },
            { x: 2.45, y: 4.27 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-17",
          name: "A-17",
          outline: [
            { x: 5.46, y: 0 },
            { x: 8, y: 0 },
            { x: 8, y: 1.6 },
            { x: 5.46, y: 1.6 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-18",
          name: "A-18",
          outline: [
            { x: 5.46, y: 1.6 },
            { x: 8, y: 1.6 },
            { x: 8, y: 6.18 },
            { x: 5.46, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-19",
          name: "A-19",
          outline: [
            { x: 2.9, y: 6.18 },
            { x: 8, y: 6.18 },
            { x: 8, y: 10 },
            { x: 2.9, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-20",
          name: "A-20",
          outline: [
            { x: 0, y: 6.18 },
            { x: 2.9, y: 6.18 },
            { x: 2.9, y: 10 },
            { x: 0, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-21",
          name: "A-21",
          outline: [
            { x: 0, y: 2.1 },
            { x: 2.45, y: 2.1 },
            { x: 2.25, y: 6.18 },
            { x: 0, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 3,
          topdownImageUrl: commonImageUrl,
        },
      ],
    },
    // Floor 5
    {
      id: "floor-4",
      name: "Floor 4",
      floorIndex: 4,
      height: height,
      apartments: [
        {
          id: "apt-22",
          name: "A-22",
          outline: [
            { x: 0, y: 0 },
            { x: 2.45, y: 0 },
            { x: 2.45, y: 2.1 },
            { x: 0, y: 2.1 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-23",
          name: "A-23",
          outline: [
            { x: 2.45, y: 0 },
            { x: 5.46, y: 0 },
            { x: 5.46, y: 4.27 },
            { x: 2.45, y: 4.27 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-24",
          name: "A-24",
          outline: [
            { x: 5.46, y: 0 },
            { x: 8, y: 0 },
            { x: 8, y: 1.6 },
            { x: 5.46, y: 1.6 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-25",
          name: "A-25",
          outline: [
            { x: 5.46, y: 1.6 },
            { x: 8, y: 1.6 },
            { x: 8, y: 6.18 },
            { x: 5.46, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-26",
          name: "A-26",
          outline: [
            { x: 2.9, y: 6.18 },
            { x: 8, y: 6.18 },
            { x: 8, y: 10 },
            { x: 2.9, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-27",
          name: "A-27",
          outline: [
            { x: 0, y: 6.18 },
            { x: 2.9, y: 6.18 },
            { x: 2.9, y: 10 },
            { x: 0, y: 10 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
        {
          id: "apt-28",
          name: "A-28",
          outline: [
            { x: 0, y: 2.1 },
            { x: 2.45, y: 2.1 },
            { x: 2.25, y: 6.18 },
            { x: 0, y: 6.18 },
          ],
          rooms: [...standardRooms],
          area: 85,
          floor: 4,
          topdownImageUrl: commonImageUrl,
        },
      ],
    },
    // Floor 6 (Penthouse)
    // {
    //   id: "floor-5",
    //   name: "Penthouse Floor",
    //   floorIndex: 5,
    //   height: height * 1.2,
    //   apartments: [
    //     {
    //       id: "apt-29",
    //       name: "A-29",
    //       outline: [
    //         { x: 0, y: 0 },
    //         { x: 8, y: 0 },
    //         { x: 8, y: 10 },
    //         { x: 0, y: 10 },
    //       ],
    //       rooms: [...standardRooms],
    //       area: 125,
    //       floor: 5,
    //       topdownImageUrl: commonImageUrl,
    //     },
    //   ],
    // },
  ],
};

export default apartmentBuilding;
