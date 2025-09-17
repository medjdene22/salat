import { Button } from "../ui/button";

export const CITIES = [
  "Adrar",
  "Aïn Defla",
  "Aïn Témouchent",
  "Alger",
  "Annaba",
  "Batna",
  "Béchar",
  "Béjaïa",
  "Biskra",
  "Blida",
  "Bordj Badji Mokhtar",
  "Bordj Bou Arréridj",
  "Bouira",
  "Boumerdès",
  "Chlef",
  "Constantine",
  "Djanet",
  "Djelfa",
  "El Bayadh",
  "El Meghaïer",
  "El Meniaa",
  "El Oued",
  "El Tarf",
  "Ghardaïa",
  "Guelma",
  "Illizi",
  "In Guezzam",
  "In Salah",
  "Jijel",
  "Khenchela",
  "Laghouat",
  "M’Sila",
  "Mascara",
  "Médéa",
  "Mila",
  "Mostaganem",
  "Naâma",
  "Oran",
  "Ouargla",
  "Oum El Bouaghi",
  "Relizane",
  "Saïda",
  "Sétif",
  "Sidi Bel Abbès",
  "Skikda",
  "Souk Ahras",
  "Tamanghasset",
  "Tébessa",
  "Tiaret",
  "Tindouf",
  "Tipaza",
  "Tissemsilt",
  "Tizi Ouzou",
  "Tlemcen",
  "Touggourt",
  "Timimoun",
];

function normalize(str: string): string {
  return str
    .normalize("NFD") // split accents from letters
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .toLowerCase();
}

export function searchCities(query: string): string[] {
  if (!query.trim()) return Array.from(CITIES);

  const normalizedQuery = normalize(query);

  return CITIES.filter((city) => normalize(city).includes(normalizedQuery));
}

type OtherCitiesProps = {
  onChange: (next: { city?: string }) => void;
};

export default function OtherCities({ onChange }: OtherCitiesProps) {
  return (
    <div className=" bg-white  space-y-4">
      <h3 className="text-xl font-semibold text-slate-900">
        Horaires de prières dans une autre ville (Algérie)
      </h3>
      <p className="text-base font-medium">
        Trouvez les horaires de prières, mawkit salat, dans les autres ville
        (wilayas) en Algérie.
      </p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-4">
        {CITIES.map((c) => (
          <button
            key={c}
            onClick={() => onChange({ city: c })}
            className="text-left  py-2  text-slate-700 font-medium  underline-of fset-4 hover:underline cursor-pointer"
          >
            Horaires de prières à {c}
          </button>
        ))}
      </div>
    </div>
  );
}
