// import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { ExampleCombobox } from "../example-combobox";
import ExampleCreatableSelect from "./select";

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
      <div className="flex flex-col sm:flex-row justify-between items-center  gap-4 ">
        <h2 className="text-lg font-semibold text-slate-900">Emplacement</h2>
        <Input
          className="h-13 w-full sm:w-1/2 md:w-1/3  bg-[#eef5fd] focus:bg-blue-100 md:text-lg md:font-medium   border-neutral-300 border border-blue-100"
          type="text"
          placeholder="city"
          value={city}
          onChange={(e) => onChange({ city: e.target.value })}
        />
        <div className="flex  justify-between  gap-4 ">
          {/*<Input
            className="h-13 w-full bg-blue-200 focus:bg-blue-300 md:text-lg md:font-medium rounded-r-none border-r-1 border-neutral-300"
            type="text"
            placeholder="country"
            value={country}
            onChange={(e) => onChange({ country: e.target.value })}
          />*/}

          <div>
            <Button
              variant="outline"
              onClick={onSubmit}
              className="h-13 text-neutral-800 px-6 cursor-pointer bg-[#eef5fd] hover:bg-blue-100"
            >
              <Search className="size-6  font-bold" strokeWidth="2" />
              Trouver
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
