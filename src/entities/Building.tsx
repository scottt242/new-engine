import { FloorData } from "../components/ModelViewer/types";


type Building = {
    imageUrl?: string;
    id: string;
    name: string;
    floors: FloorData[];
};

export default Building;