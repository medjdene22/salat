// import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import { Input } from "../ui/input";
import { ExampleCombobox } from "../example-combobox";
import ExampleCreatableSelect from "./select";
import { useEffect, useRef, useState } from "react";
import { searchCities } from "./OtherCities";
import { Card } from "../ui/card";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { ScrollArea } from "../ui/scroll-area";

const COUNTRIES: Record<string, string[]> = {
  Algeria: [
    "Algiers",
    "Oran",
    "Constantine",
    "Blida",
    "Tizi Ouzou",
    "Annaba",
    "Setif",
    "Bejaia",
    "Batna",
    "Sidi Bel Abbes",
  ],
};

export default function CitySelector({
  country,
  city,
  onChange,
  onSubmit,
}: {
  country: string;
  city: string;
  onChange: (next: { country?: string; city?: string }) => void;
  onSubmit: () => void;
}) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState<string[]>([]);
  const searchRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const results = searchCities(query);
    setFilteredCities(results); // Limit to 8 results
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCitySelect = (city: string) => {
    onChange({ city: city });
    // setQuery(city);
    setIsOpen(false);
  };
  // const cities = useMemo(() => COUNTRIES[country] ?? [], [country]);

  return (
    <div className=" bg-white py-4 md:py-6 w-full ">
      <div className="flex flex-col sm:flex-row justify-center  gap-4 ">
        <Popover open={isOpen}>
          {/*<h2 className="text-lg font-semibold text-slate-900">Emplacement</h2>*/}
          <PopoverTrigger
            className="input relative w-full sm:w-1/2 md:w-1/3 "
            ref={searchRef}
          >
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2  h-5 w-5 text-muted-foreground" />

            <Input
              className="h-13 pl-12  bg-[#eef5fd] focus:bg-blue-100 md:text-lg md:font-medium    border border-blue-100"
              type="text"
              placeholder="city"
              value={query}
              onFocus={() => {
                setIsOpen(true);
              }}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
            />
          </PopoverTrigger>

          {/*{isOpen && filteredCities.length > 0 && (*/}
          <PopoverContent
            // align="start"
            className=" mt-1 z-50  overflow-auto shadow-elegant "
          >
            <ScrollArea className=" max-h-64 ">
              {filteredCities.map((city2) => (
                <button
                  key={city2}
                  onClick={() => handleCitySelect(city2)}
                  className={cn(
                    "w-full text-left px-3 py-2 my-1 rounded-md transition-colors cursor-pointer",
                    "hover:bg-lime-100 hover:text-neutral-800 flex items-center gap-2",
                    city2 === city &&
                      "bg-lime-600 text-white hover:bg-lime-500  hover:text-white",
                  )}
                >
                  <MapPin className="h-4 w-4 opacity-60" />
                  <span>{city2}</span>
                </button>
              ))}
            </ScrollArea>
          </PopoverContent>
          {/*)}*/}

          {/*<div className="flex  justify-between  gap-4 ">*/}
          {/*<Input
            className="h-13 w-full bg-blue-200 focus:bg-blue-300 md:text-lg md:font-medium rounded-r-none border-r-1 border-neutral-300"
            type="text"
            placeholder="country"
            value={country}
            onChange={(e) => onChange({ country: e.target.value })}
          />*/}

          {/*<div>
            <Button
              variant="outline"
              onClick={onSubmit}
              className="h-13 text-neutral-800 px-6 cursor-pointer bg-[#eef5fd] hover:bg-blue-100"
            >
              <Search className="size-6  font-bold" strokeWidth="2" />
              Trouver
            </Button>
          </div>*/}
          {/*</div>*/}
        </Popover>
      </div>
    </div>
  );
}
