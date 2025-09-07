import { Button } from "../ui/button";

const CITIES = [
  "Adrar",
  "Chlef",
  "Laghouat",
  "Oum El Bouaghi",
  "Batna",
  "Béjaïa",
  "Biskra",
  "Béchar",
  "Blida",
  "Bouira",
  "Tamanrasset",
  "Tébessa",
  "Tlemcen",
  "Tiaret",
  "Tizi Ouzou",
  "Alger",
  "Djelfa",
  "Jijel",
  "Sétif",
  "Saïda",
  "Skikda",
  "Sidi Bel Abbès",
  "Annaba",
  "Guelma",
  "Constantine",
  "Médéa",
  "Mostaganem",
  "M’Sila",
  "Mascara",
  "Ouargla",
  "Oran",
  "El Bayadh",
  "Illizi",
  "Bordj Bou Arreridj",
  "Boumerdès",
  "El Tarf",
  "Tindouf",
  "Tissemsilt",
  "El Oued",
  "Khenchela",
  "Souk Ahras",
  "Tipaza",
  "Mila",
  "Aïn Defla",
  "Naâma",
  "Aïn Témouchent",
  "Ghardaïa",
  "Relizane",
  "El M’Ghair",
  "El Meniaa",
  "Ouled Djellal",
  "Bordj Baji Mokhtar",
  "Béni Abbès",
  "Timimoun",
  "Touggourt",
  "Djanet",
  "In Salah",
  "In Guezzam",
];
type OtherCitiesProps = {
  onChange: (next: CityChange) => void;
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
