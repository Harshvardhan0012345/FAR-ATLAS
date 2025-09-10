"use client"

import { useState, useEffect } from "react"
import { AppHeader } from "@/components/app-header" // Assuming this component exists
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button" // For the Apply button
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select" // For dropdowns

// Import Leaflet & React-Leaflet components
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L, { Layer } from "leaflet"  
import { GeoJsonObject } from "geojson"  

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
})

type FilterData = {
  [key: string]: {
    [key: string]: string[]
  }
}

const filterData: FilterData = {
  Odisha: {
    Khordha: ["Bhubaneswar Block", "Jatani Block", "Tangi Block"],
    Cuttack: ["Cuttack Sadar Block", "Niali Block", "Tigiria Block"],
    Puri: ["Puri Sadar Block", "Gop Block", "Kanas Block"],
    Ganjam: ["Brahmapur Block", "Chhatrapur Block", "Hinjilicut Block"],
    Sundargarh: ["Sundargarh Sadar Block", "Rourkela Block", "Lathikata Block"],
  },
}

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [geoJsonData, setGeoJsonData] = useState<GeoJsonObject | null>(null)

  // State for managing filter selections
  const [selectedState, setSelectedState] = useState("")
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedBlock, setSelectedBlock] = useState("")

  // State for available districts and blocks
  const [districts, setDistricts] = useState<string[]>([])
  const [blocks, setBlocks] = useState<string[]>([])

  // Load GeoJSON data
  useEffect(() => {
    fetch("/sample_areas.geojson")
      .then((res) => res.json())
      .then((data) => setGeoJsonData(data))
  }, [])

  // Update districts when state changes
  useEffect(() => {
    if (selectedState && filterData[selectedState]) {
      setDistricts(Object.keys(filterData[selectedState]));
    } else {
      setDistricts([]);
    }
    setSelectedDistrict("");
    setSelectedBlock("");
  }, [selectedState]);

  // Update blocks when district changes
  useEffect(() => {
    if (selectedState && selectedDistrict && filterData[selectedState]?.[selectedDistrict]) {
      setBlocks(filterData[selectedState][selectedDistrict]);
    } else {
      setBlocks([]);
    }
    setSelectedBlock("");
  }, [selectedDistrict, selectedState]);

  // Define types for the feature and layer parameters
  const onEachFeature = (feature: GeoJSON.Feature, layer: Layer) => {
    if (feature.properties && feature.properties.name) {
      layer.bindPopup(
        `<strong>Area Name:</strong> ${feature.properties.name}<br/>
         <strong>Status:</strong> ${feature.properties.status || "N/A"}`
      );
    }
  };

  const position: L.LatLngExpression = [20.5937, 78.9629]

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <AppHeader onToggleSidebar={() => setSidebarOpen((s) => !s)} />
      <main className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside
          className={cn(
            "relative border-r border-border bg-background transition-all duration-200 ease-in-out",
            sidebarOpen ? "w-80" : "w-0",
          )}
          aria-hidden={!sidebarOpen}
        >
          <div className={cn("h-full overflow-y-auto p-4 space-y-4", sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0")}>
            <h3 className="text-lg font-medium">Filters</h3>
            
            <Select onValueChange={setSelectedState} value={selectedState}>
              <SelectTrigger><SelectValue placeholder="Select a state" /></SelectTrigger>
              <SelectContent>
                {Object.keys(filterData).map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={setSelectedDistrict} value={selectedDistrict} disabled={!selectedState}>
              <SelectTrigger><SelectValue placeholder="Select a district" /></SelectTrigger>
              <SelectContent>
                {districts.map((district) => (
                  <SelectItem key={district} value={district}>{district}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={setSelectedBlock} value={selectedBlock} disabled={!selectedDistrict}>
              <SelectTrigger><SelectValue placeholder="Select a block" /></SelectTrigger>
              <SelectContent>
                {blocks.map((block) => (
                  <SelectItem key={block} value={block}>{block}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button className="w-full">Apply Filters</Button>

          </div>
          {sidebarOpen ? (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-[-12px] top-4 z-10 h-6 w-6 rounded-md border border-border bg-background text-xs shadow-sm"
            >
              {"<"}
            </button>
          ) : null}
        </aside>

        {/* Content area */}
        <section className="flex min-w-0 flex-1 flex-col">
          {!sidebarOpen ? (
            <div className="p-2">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-2 text-sm shadow-sm"
              >
                {">"} <span className="ml-1">Filters</span>
              </button>
            </div>
          ) : null}

          {/* Map container */}
          <div className="mx-4 mb-4 mt-2 flex-1 rounded-lg border border-border">
            <MapContainer
              center={position}
              zoom={5}
              scrollWheelZoom={true}
              className="h-full w-full rounded-lg"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {geoJsonData && <GeoJSON data={geoJsonData} onEachFeature={onEachFeature} />}
            </MapContainer>
          </div>
        </section>
      </main>
    </div>
  )
}5