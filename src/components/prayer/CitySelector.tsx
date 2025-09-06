// import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Input } from "../ui/input";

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
  // const cities = useMemo(() => COUNTRIES[country] ?? [], [country]);

  return (
    <div className=" bg-white py-4 md:py-6 w-full ">
      <div className="flex flex-row md:items-end gap-x-4 ">
        <div className="flex w-full">
          <Input
            className="h-13 w-full bg-secondary focus:bg-neutral-300 md:text-lg md:font-medium rounded-r-none border-r-1 border-neutral-300"
            type="text"
            placeholder="country"
            value={country}
            onChange={(e) => onChange({ country: e.target.value })}
          />
          <Input
            className="h-13 w-full  bg-secondary focus:bg-neutral-300 md:text-lg md:font-medium rounded-l-none border-l-1 border-neutral-300"
            type="text"
            placeholder="city"
            value={city}
            onChange={(e) => onChange({ city: e.target.value })}
          />
        </div>
        <div>
          <Button
            variant="secondary"
            onClick={onSubmit}
            className="h-13  px-6 cursor-pointer"
          >
            <Search
              className="size-6 text-neutral-500 font-bold"
              strokeWidth="2"
            />
            Trouver
          </Button>
        </div>
      </div>
    </div>
  );
}
