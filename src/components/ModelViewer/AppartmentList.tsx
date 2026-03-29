import React, { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ChevronDown, ChevronLeft, Hotel } from "lucide-react";
import { ApartmentFootprint, Building } from "../ModelViewer/types";

interface ApartmentListProps {
  building: Building;
  hoveredAptId: ApartmentFootprint | null;
  setSelected: React.Dispatch<React.SetStateAction<ApartmentFootprint | null>>;
  setHovered: React.Dispatch<React.SetStateAction<ApartmentFootprint | null>>;
}

export function ApartmentList({
  building,
  hoveredAptId,
  setSelected,
  setHovered,
}: ApartmentListProps): JSX.Element {
  const apartments = building.floors.flatMap((floor) => floor.apartments);

  const handleListHover = useCallback(
    (apartment: ApartmentFootprint | null) => {
      if (apartment === null) {
        setHovered(null);
      } else {
        setHovered(apartment);
      }
    },
    [building.floors]
  );

  const handleListClick = useCallback(
    (apartment: ApartmentFootprint) => {
      setSelected(apartment);
    },
    [building.floors]
  );
  return (
    <div className="bg-[#ffffffa1] backdrop-blur-md rounded-2xl w-full h-full p-4 flex flex-col pointer-events-auto shadow-xl">
      <div className="flex flex-col w-full items-start">
        <div className="flex items-center space-x-2">
          <button className="p-2 bg-white rounded-full shadow-xl">
            <Hotel size={20} />
          </button>
          <h2 className="text-2xl font-semibold">{building.name}</h2>
        </div>
        <div className="my-2" />
        <div className="flex flex-row justify-between w-full items-center">
          <p className="text-black text-md">
            {apartments.length} <span className="font-extralight">Units</span>
          </p>
          <div className="flex space-x-2 items-center">
            <button className="flex items-center justify-center shadow-xl space-x-1 px-3 py-1.5 bg-white rounded-full text-sm">
              Filters
            </button>
            <button className="flex items-center justify-center shadow-xl space-x-1 px-3 py-1.5 bg-white rounded-full text-sm">
              <select className="-mt-0.5 bg-transparent appearance-none">
                <option>Available</option>
                <option>Sold</option>
              </select>
              <ChevronDown size={15} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
      <div className="my-2"></div>
      <UnitList
        apartments={apartments}
        hoveredApartment={hoveredAptId}
        onAptHover={handleListHover}
        onAptClick={handleListClick}
      />
    </div>
  );
}

// ───────────────────────────────────
// UnitList sits below and supplies the actual table
// ───────────────────────────────────

type SortKey = keyof ApartmentFootprint;
type SortDirection = "asc" | "desc";

interface UnitListProps {
  apartments: ApartmentFootprint[];
  hoveredApartment: ApartmentFootprint | null;
  onAptHover: (apartment: ApartmentFootprint | null) => void;
  onAptClick: (apartment: ApartmentFootprint) => void;
}

export function UnitList({
  apartments,
  hoveredApartment,
  onAptHover,
  onAptClick,
}: UnitListProps): JSX.Element {
  const [units, setUnits] = useState<ApartmentFootprint[]>(apartments);
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (key: SortKey) => {
    const newDirection =
      sortKey === key && sortDirection === "asc" ? "desc" : "asc";
    setSortKey(key);
    setSortDirection(newDirection);
    const sorted = [...units].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      if (typeof aVal === "number" && typeof bVal === "number") {
        return newDirection === "asc" ? aVal - bVal : bVal - aVal;
      } else {
        return newDirection === "asc"
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal));
      }
    });
    setUnits(sorted);
  };

  const headers: { label: string; key: SortKey }[] = [
    { label: "ID", key: "id" },
    { label: "Area", key: "area" },
    { label: "Floor", key: "floor" },
    { label: "Rooms", key: "rooms" },
  ];

  return (
    <div className="bg-white text-black w-full rounded-xl overflow-hidden shadow-xl flex flex-col">
      {/* ─────────── HEADER ─────────── */}
      <div className="flex-none">
      <table className="w-full table-fixed text-sm">
        {/* 1) Define exact widths for each column */}
        <colgroup>
          <col className="w-[30%]" /> {/* Name */}
          <col className="w-[30%]" /> {/* Area */}
          <col className="w-[20%]" /> {/* Floor */}
          <col className="w-[20%]" /> {/* Rooms */}
        </colgroup>

        <thead className="bg-white">
          <tr>
            {headers.map((h) => (
              <th
                key={h.key}
                className="cursor-pointer text-gray-400 hover:text-black py-2 pl-2"
                onClick={() => handleSort(h.key)}
              >
                <div className="flex items-center gap-1">
                  {h.label}
                  {sortKey === h.key && (
                    <ChevronDown
                      className={clsx("transition-transform", {
                        "rotate-180": sortDirection === "asc",
                      })}
                      size={14}
                    />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
      </table>
      </div>

      {/* ─────────── BODY ─────────── */}
      <div className="flex-1 overflow-y-auto max-h-full custom-scrollbar">
        <table className="w-full table-fixed text-sm">
          {/* 2) Repeat the same colgroup so columns line up exactly */}
          <colgroup>
            <col className="w-[30%]" /> {/* Name */}
            <col className="w-[30%]" /> {/* Area */}
            <col className="w-[20%]" /> {/* Floor */}
            <col className="w-[20%]" /> {/* Rooms */}
          </colgroup>

          <tbody className="divide-y">
            {units.map((u) => (
              <tr
                key={u.id}
                data-apt-id={u.id}
                className="transition-colors duration-150 hover:bg-gray-200 bg-gray-50"
                onMouseEnter={() => onAptHover(u)}
                onMouseLeave={() => onAptHover(null)}
                onClick={() => onAptClick(u)}
              >
                <td className="px-3 py-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full inline-block bg-green-500" />
                  {u.name}
                </td>
                <td className="px-3 py-2">{u.area.toFixed(2)}m²</td>
                <td className="px-3 py-2">{u.floor}</td>
                <td className="px-3 py-2">{u.rooms.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
