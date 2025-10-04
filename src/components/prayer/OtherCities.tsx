import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export const CITIESFR = [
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

export const CITIES = {
  Adrar: { fr: "Adrar", ar: "أدرار" },
  "Aïn Defla": { fr: "Aïn Defla", ar: "عين الدفلى" },
  "Aïn Témouchent": { fr: "Aïn Témouchent", ar: "عين تيموشنت" },
  Alger: { fr: "Alger", ar: "الجزائر" },
  Annaba: { fr: "Annaba", ar: "عنابة" },
  Batna: { fr: "Batna", ar: "باتنة" },
  Béchar: { fr: "Béchar", ar: "بشار" },
  Béjaïa: { fr: "Béjaïa", ar: "بجاية" },
  Biskra: { fr: "Biskra", ar: "بسكرة" },
  Blida: { fr: "Blida", ar: "البليدة" },
  "Bordj Badji Mokhtar": { fr: "Bordj Badji Mokhtar", ar: "برج باجي مختار" },
  "Bordj Bou Arréridj": { fr: "Bordj Bou Arréridj", ar: "برج بوعريريج" },
  Bouira: { fr: "Bouira", ar: "البويرة" },
  Boumerdès: { fr: "Boumerdès", ar: "بومرداس" },
  Chlef: { fr: "Chlef", ar: "الشلف" },
  Constantine: { fr: "Constantine", ar: "قسنطينة" },
  Djanet: { fr: "Djanet", ar: "جانت" },
  Djelfa: { fr: "Djelfa", ar: "الجلفة" },
  "El Bayadh": { fr: "El Bayadh", ar: "البيض" },
  "El Meghaïer": { fr: "El Meghaïer", ar: "المغير" },
  "El Meniaa": { fr: "El Meniaa", ar: "المنيعة" },
  "El Oued": { fr: "El Oued", ar: "الوادي" },
  "El Tarf": { fr: "El Tarf", ar: "الطارف" },
  Ghardaïa: { fr: "Ghardaïa", ar: "غرداية" },
  Guelma: { fr: "Guelma", ar: "قالمة" },
  Illizi: { fr: "Illizi", ar: "اليزي" },
  "In Guezzam": { fr: "In Guezzam", ar: "إن قزام" },
  "In Salah": { fr: "In Salah", ar: "إن صالح" },
  Jijel: { fr: "Jijel", ar: "جيجل" },
  Khenchela: { fr: "Khenchela", ar: "خنشلة" },
  Laghouat: { fr: "Laghouat", ar: "الأغواط" },
  "M’Sila": { fr: "M’Sila", ar: "المسيلة" },
  Mascara: { fr: "Mascara", ar: "معسكر" },
  Médéa: { fr: "Médéa", ar: "المدية" },
  Mila: { fr: "Mila", ar: "ميلة" },
  Mostaganem: { fr: "Mostaganem", ar: "مستغانم" },
  Naâma: { fr: "Naâma", ar: "النعامة" },
  Oran: { fr: "Oran", ar: "وهران" },
  Ouargla: { fr: "Ouargla", ar: "ورقلة" },
  "Oum El Bouaghi": { fr: "Oum El Bouaghi", ar: "أم البواقي" },
  Relizane: { fr: "Relizane", ar: "غليزان" },
  Saïda: { fr: "Saïda", ar: "سعيدة" },
  Sétif: { fr: "Sétif", ar: "سطيف" },
  "Sidi Bel Abbès": { fr: "Sidi Bel Abbès", ar: "سيدي بلعباس" },
  Skikda: { fr: "Skikda", ar: "سكيكدة" },
  "Souk Ahras": { fr: "Souk Ahras", ar: "سوق أهراس" },
  Tamanghasset: { fr: "Tamanghasset", ar: "تمنراست" },
  Tébessa: { fr: "Tébessa", ar: "تبسة" },
  Tiaret: { fr: "Tiaret", ar: "تيارت" },
  Tindouf: { fr: "Tindouf", ar: "تندوف" },
  Tipaza: { fr: "Tipaza", ar: "تيبازة" },
  Tissemsilt: { fr: "Tissemsilt", ar: "تيسمسيلت" },
  "Tizi Ouzou": { fr: "Tizi Ouzou", ar: "تيزي وزو" },
  Tlemcen: { fr: "Tlemcen", ar: "تلمسان" },
  Touggourt: { fr: "Touggourt", ar: "تقرت" },
  Timimoun: { fr: "Timimoun", ar: "تيميمون" },
};

export type CityKey = keyof typeof CITIES;

function normalize(str: string): string {
  return str
    .normalize("NFD") // split accents from letters
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .toLowerCase();
}

export function searchCities(query: string, vr: "fr" | "ar") {
  const entries = Object.entries(CITIES) as [
    CityKey,
    { fr: string; ar: string },
  ][];

  if (!query.trim()) {
    // return all as { key, value }
    return entries.map(([key, value]) => ({
      key,
      value: value[vr],
    }));
  }

  const normalizedQuery = normalize(query);

  return entries
    .filter(([, c]) => normalize(c[vr]).includes(normalizedQuery))
    .map(([key, c]) => ({
      key,
      value: c[vr],
    }));
}

type OtherCitiesProps = {
  onChange: (next: { city?: CityKey }) => void;
  vr?: "fr" | "ar";
};

export default function OtherCities({ onChange, vr = "fr" }: OtherCitiesProps) {
  return (
    <div className="  bg space-y-4">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        {vr === "fr"
          ? "Horaires de prières dans une autre ville (Algérie)"
          : "مواقيت الصلاة في مدينة أخرى (الجزائر)"}
      </h3>
      <p className="text-base font-medium text-slate-900 dark:text-slate-100">
        {vr === "fr"
          ? "Trouvez les horaires de prières, mawkit salat, dans les autres villes (wilayas) en Algérie."
          : "اكتشف مواقيت الصلاة في باقي المدن (الولايات) بالجزائر."}
      </p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-4 ">
        {(
          Object.entries(CITIES) as [CityKey, { fr: string; ar: string }][]
        ).map(([key, city]) => (
          <button
            key={key}
            onClick={() => onChange({ city: key })}
            className={cn(
              "  py-2  text-slate-700 dark:text-slate-200 font-medium  underline-of fset-4 hover:underline cursor-pointer",
              vr === "fr" ? "text-left" : "text-right",
            )}
          >
            {vr === "fr"
              ? `Horaires de prières à ${city[vr]}`
              : `مواقيت الصلاة في ${city[vr]}`}{" "}
          </button>
        ))}
      </div>
    </div>
  );
}
