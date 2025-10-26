import { createFileRoute } from "@tanstack/react-router";
import CitySelector from "@/components/prayer/CitySelector";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchCalendarByCity,
  fetchTimingsByCity,
  formatHijri,
  toDDMMYYYY,
  getNextPrayer,
  type CalendarDay,
  type Timings,
  type TimingsResponse,
  type NextPrayerInfo,
} from "@/lib/aladhan";
// import { Button } from "@/components/ui/button";
// import { Search } from "lucide-react";
import PrayerCard from "@/components/prayer/PrayerCard";
import WeeklyTable from "@/components/prayer/WeeklyTable";
import OtherCities, {
  CITIES,
  type CityKey,
} from "@/components/prayer/OtherCities";
import Cookies from "js-cookie";
import { useSharedState } from "@/hooks/SharedStateContext";
import PrayerTimesSection from "@/components/PrayerTimesSection";

export const Route = createFileRoute("/fr")({
  component: RouteComponent,
});

function RouteComponent() {
  const [country, setCountry] = useState("Algeria");
  const { city, setCity } = useSharedState();
  const [cityserch, setCitySearch] = useState(Cookies.get("city") ?? "Algiers");

  const [todayData, setTodayData] = useState<TimingsResponse | null>(null);
  const [tomorrowFajr, setTomorrowFajr] = useState<string | undefined>(
    undefined,
  );
  const [week, setWeek] = useState<CalendarDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setTodayData(null);
    setWeek([]);
    setLoading(true);
    setError(null);
    Cookies.set("city", city);
    try {
      const today = new Date();
      const dateStr = toDDMMYYYY(today);
      const [t1, t2, cal] = await Promise.all([
        fetchTimingsByCity(dateStr, city, country, 19),
        fetchTimingsByCity(
          toDDMMYYYY(
            new Date(
              today.getFullYear(),
              today.getMonth(),
              today.getDate() + 1,
            ),
          ),
          city,
          country,
          19,
        ),
        fetchCalendarByCity(
          today.getMonth() + 1,
          today.getFullYear(),
          city,
          country,
          19,
        ),
      ]);
      setTodayData(t1);
      setTomorrowFajr(t2.data.timings.Fajr);
      // Build 7-day window starting today
      const idxStart = cal.data.findIndex(
        (d) => d.date.gregorian.date === dateStr,
      );
      const days: CalendarDay[] =
        idxStart >= 0
          ? cal.data.slice(idxStart, idxStart + 7)
          : cal.data.slice(0, 7);
      setWeek(days);
    } catch (e: any) {
      setError(e?.message ?? "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }, [city, country]);

  useEffect(() => {
    loadData();
    setCitySearch(city);
  }, [city]);

  const timings: Timings | null = todayData?.data.timings ?? null;

  const headingCity = useMemo(() => {
    return CITIES[city].fr;
  }, [city]);

  return (
    <main className="min-h-screen   font-family-be-vietnam-pro">
      <div className="container mx-auto max-w-5xl mt-5 pb-2">
        {/* Location search */}
        {/*<section className="flex items-center justify-center gap-8">*/}
        <CitySelector
          vr="fr"
          country={country}
          city={cityserch}
          onChange={(next) => {
            console.log("handleCitySelect", next.city);

            if (next.country !== undefined) setCountry(next.country);
            if (next.city !== undefined) setCity(next.city);
          }}
          onSubmit={() => {
            setCity(cityserch);
            loadData();
          }}
        />
        {/*</section>*/}
      </div>

      <hr className="h-2 w-full " />
      <div className="container mx-auto max-w-5xl mt-5 bg-[url('/download.png')] bg-contain bg-no-repeat bg-right h-full pb-16">
        {/* Main prayer times */}
        <PrayerTimesSection
          vr="fr"
          headingCity={headingCity}
          todayData={todayData}
          timings={timings}
          tomorrowFajr={tomorrowFajr}
          loading={loading}
          error={error}
        />
      </div>

      <hr className="h-2 w-full " />

      <div className="container mx-auto max-w-5xl mt-8 pb-16 ">
        {week[0] && (
          <section className="grid gap-3 ">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 ">
              Heures de prières (7 Jour)
            </h2>
            <p className="text-base font-medium text-slate-900 dark:text-slate-100">
              Horaires des prières musulmanes {headingCity}{" "}
              {week[0].date.gregorian.month.en} {week[0].date.gregorian.year},
              Fajr, Dhuhr, Asr, Maghrib et Isha'a. Quelle est l'heure de prières
              pour juillet 2025 à {headingCity}
            </p>
            <WeeklyTable days={week} vr="en" />
          </section>
        )}
      </div>

      <div className="container mx-auto max-w-5xl  pb-16 ">
        <section className="grid gap-3">
          <OtherCities
            vr="fr"
            onChange={(next: { city?: CityKey }) => {
              if (next.city === undefined) return;
              setCity(next.city);
              // setCitySearch(next.city);

              window.scrollTo({ top: 0, behavior: "smooth" });
              console.log(city);
            }}

            // onPick={(next) => {
            //   if (next.city !== undefined) setCity(next.city);
            //   // auto fetch
            //   setTimeout(() => {
            //     loadData();
            //   }, 0);
            // }}
          />
        </section>
      </div>
    </main>
  );
}

export const daysMap = new Map<string, string>([
  ["Monday", "Lundi"],
  ["Tuesday", "Mardi"],
  ["Wednesday", "Mercredi"],
  ["Thursday", "Jeudi"],
  ["Friday", "Vendredi"],
  ["Saturday", "Samedi"],
  ["Sunday", "Dimanche"],
]);

export function translateDayToFrench(day: string): string | null {
  const normalizedDay =
    day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();

  return daysMap.get(normalizedDay) ?? null;
}
