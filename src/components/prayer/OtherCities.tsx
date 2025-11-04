import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Link } from "@tanstack/react-router";

export const CITIES = {
  adrar: { fr: "Adrar", ar: "أدرار" },
  "ain-defla": { fr: "Aïn Defla", ar: "عين الدفلى" },
  "ain-temouchent": { fr: "Aïn Témouchent", ar: "عين تيموشنت" },
  alger: { fr: "Alger", ar: "الجزائر" },
  annaba: { fr: "Annaba", ar: "عنابة" },
  batna: { fr: "Batna", ar: "باتنة" },
  bechar: { fr: "Béchar", ar: "بشار" },
  bejaia: { fr: "Béjaïa", ar: "بجاية" },
  biskra: { fr: "Biskra", ar: "بسكرة" },
  blida: { fr: "Blida", ar: "البليدة" },
  "bordj-badji-mokhtar": { fr: "Bordj Badji Mokhtar", ar: "برج باجي مختار" },
  "bordj-bou-arréridj": { fr: "Bordj Bou Arréridj", ar: "برج بوعريريج" },
  bouira: { fr: "Bouira", ar: "البويرة" },
  boumerdes: { fr: "Boumerdès", ar: "بومرداس" },
  chlef: { fr: "Chlef", ar: "الشلف" },
  constantine: { fr: "Constantine", ar: "قسنطينة" },
  djanet: { fr: "Djanet", ar: "جانت" },
  djelfa: { fr: "Djelfa", ar: "الجلفة" },
  "el-bayadh": { fr: "El Bayadh", ar: "البيض" },
  "el-meghaier": { fr: "El Meghaïer", ar: "المغير" },
  "el-meniaa": { fr: "El Meniaa", ar: "المنيعة" },
  "el-oued": { fr: "El Oued", ar: "الوادي" },
  "el-tarf": { fr: "El Tarf", ar: "الطارف" },
  ghardaia: { fr: "Ghardaïa", ar: "غرداية" },
  guelma: { fr: "Guelma", ar: "قالمة" },
  illizi: { fr: "Illizi", ar: "اليزي" },
  "in-guezzam": { fr: "In Guezzam", ar: "إن قزام" },
  "in-salah": { fr: "In Salah", ar: "إن صالح" },
  jijel: { fr: "Jijel", ar: "جيجل" },
  khenchela: { fr: "Khenchela", ar: "خنشلة" },
  laghouat: { fr: "Laghouat", ar: "الأغواط" },
  msila: { fr: "M’Sila", ar: "المسيلة" },
  mascara: { fr: "Mascara", ar: "معسكر" },
  medea: { fr: "Médéa", ar: "المدية" },
  mila: { fr: "Mila", ar: "ميلة" },
  mostaganem: { fr: "Mostaganem", ar: "مستغانم" },
  naama: { fr: "Naâma", ar: "النعامة" },
  oran: { fr: "Oran", ar: "وهران" },
  ouargla: { fr: "Ouargla", ar: "ورقلة" },
  "oum-el-bouaghi": { fr: "Oum El Bouaghi", ar: "أم البواقي" },
  relizane: { fr: "Relizane", ar: "غليزان" },
  saida: { fr: "Saïda", ar: "سعيدة" },
  setif: { fr: "Sétif", ar: "سطيف" },
  "sidi-bel-abbes": { fr: "Sidi Bel Abbès", ar: "سيدي بلعباس" },
  skikda: { fr: "Skikda", ar: "سكيكدة" },
  "souk-ahras": { fr: "Souk Ahras", ar: "سوق أهراس" },
  tamanghasset: { fr: "Tamanghasset", ar: "تمنراست" },
  tebessa: { fr: "Tébessa", ar: "تبسة" },
  tiaret: { fr: "Tiaret", ar: "تيارت" },
  tindouf: { fr: "Tindouf", ar: "تندوف" },
  tipaza: { fr: "Tipaza", ar: "تيبازة" },
  tissemsilt: { fr: "Tissemsilt", ar: "تيسمسيلت" },
  "tizi-ouzou": { fr: "Tizi Ouzou", ar: "تيزي وزو" },
  tlemcen: { fr: "Tlemcen", ar: "تلمسان" },
  touggourt: { fr: "Touggourt", ar: "تقرت" },
  timimoun: { fr: "Timimoun", ar: "تيميمون" },
};

export type CityKey = keyof typeof CITIES;
export const CityKeys = Object.entries(CITIES).map(([key, _]) => key);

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
          <Link
            to={vr === "fr" ? "/fr/$city" : "/$city"}
            params={{ city: key }}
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
          </Link>
        ))}
      </div>
    </div>
  );
}
