"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"

type SidebarFiltersProps = {
  onApply?: (values: { state?: string; district?: string; block?: string }) => void
}

export function SidebarFilters({ onApply }: SidebarFiltersProps) {
  const [stateVal, setStateVal] = useState<string | undefined>()
  const [districtVal, setDistrictVal] = useState<string | undefined>()
  const [blockVal, setBlockVal] = useState<string | undefined>()

  return (
    <div className="flex h-full flex-col">
      <h2 className="mb-4 text-base font-semibold">Filters</h2>

      <div className="flex flex-col gap-4">
        {/* State */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="select-state">Select State</Label>
          <Select value={stateVal} onValueChange={setStateVal}>
            <SelectTrigger id="select-state" className="w-full">
              <SelectValue placeholder="Choose a state" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>States</SelectLabel>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                <SelectItem value="odisha">Odisha</SelectItem>
                <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                <SelectItem value="jharkhand">Jharkhand</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* District */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="select-district">Select District</Label>
          <Select value={districtVal} onValueChange={setDistrictVal}>
            <SelectTrigger id="select-district" className="w-full">
              <SelectValue placeholder="Choose a district" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Districts</SelectLabel>
                <SelectItem value="district-a">District A</SelectItem>
                <SelectItem value="district-b">District B</SelectItem>
                <SelectItem value="district-c">District C</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Block */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="select-block">Select Block</Label>
          <Select value={blockVal} onValueChange={setBlockVal}>
            <SelectTrigger id="select-block" className="w-full">
              <SelectValue placeholder="Choose a block" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Blocks</SelectLabel>
                <SelectItem value="block-1">Block 1</SelectItem>
                <SelectItem value="block-2">Block 2</SelectItem>
                <SelectItem value="block-3">Block 3</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6">
        <Button
          className="w-full"
          onClick={() => onApply?.({ state: stateVal, district: districtVal, block: blockVal })}
        >
          Apply Filters
        </Button>
      </div>

      {/* Spacer to push content up and maintain clean layout */}
      <div className="mt-auto pt-2 text-xs text-muted-foreground"></div>
    </div>
  )
}
