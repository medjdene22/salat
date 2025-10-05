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

export const Route = createFileRoute("/")({
  component: RouteComponent,
  head: () => {
    return {
      meta: [
        { title: "في بلادي صلاة" },
        {
          name: "description",
          content:
            "تحقق من أوقات الصلاة الدقيقة لمدينتك يوميًا. تابع مواعيد الفجر والظهر والعصر والمغرب والعشاء بسهولة.",
        },
      ],
    };
  },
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
  const [nextPrayer, setNextPrayer] = useState<NextPrayerInfo | null>(null);
  const [countdown, setCountdown] = useState<string>("");

  const loadData = useCallback(async () => {
    setTodayData(null);
    setWeek([]);
    setLoading(true);
    setError(null);
    Cookies.set("city", city);
    try {
      const today = new Date();
      const dateStr = toDDMMYYYY(today);
      const [t1, t2, cal, cal2] = await Promise.all([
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
        fetchCalendarByCity(
          today.getMonth() + 2,
          today.getFullYear(),
          city,
          country,
          19,
        ),
      ]);
      setTodayData(t1);
      setTomorrowFajr(t2.data.timings.Fajr);

      const combinedCal = [...cal.data, ...cal2.data];
      // Build 7-day window starting today
      const idxStart = combinedCal.findIndex(
        (d) => d.date.gregorian.date === dateStr,
      );
      const days: CalendarDay[] =
        idxStart >= 0
          ? combinedCal.slice(idxStart, idxStart + 7)
          : combinedCal.slice(0, 7);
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
    return CITIES[city].ar;
  }, [city]);

  // Get next prayer and set up countdown timer
  useEffect(() => {
    if (timings && todayData) {
      const updateNextPrayer = () => {
        const nextPrayerInfo = getNextPrayer(timings, tomorrowFajr);
        setNextPrayer(nextPrayerInfo);

        // Format countdown as HH:MM:SS
        const totalSeconds = nextPrayerInfo.remainingSeconds;
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        const formattedCountdown = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
        setCountdown(formattedCountdown);
      };

      // Update immediately
      updateNextPrayer();

      // Update every second
      const interval = setInterval(updateNextPrayer, 1000);

      return () => clearInterval(interval);
    }
  }, [timings, tomorrowFajr, todayData]);

  return (
    <main className="min-h-screen   font-family-Kufi">
      <div className="container mx-auto max-w-5xl mt-5 pb-2">
        {/* Location search */}
        {/*<section className="flex items-center justify-center gap-8">*/}
        <CitySelector
          vr="ar"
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

      <hr className="h-2 w-full " dir="rtl" />
      <div className="container mx-auto max-w-5xl mt-5 bg-[url('/download.png')] bg-contain bg-no-repeat bg-right h-full pb-16">
        {/* Main prayer times */}
        <section className="grid gap-8  ">
          <div className="flex flex-col md:flex-row-reverse md:items-end md:justify-between gap-2 text-right">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {`مواقيت الصلاة في ${headingCity}`}
            </h1>
            {todayData && (
              <p className="text-slate-900 dark:text-slate-100 font-medium">
                {todayData.data.date.hijri.weekday.ar}{" "}
                {formatHijri(todayData.data.date.hijri, "ar")}{" "}
                {/*{todayData.data.date.readable}*/}
              </p>
            )}
          </div>

          {loading && (
            <div
              className="rounded-xl border bg-white p-6 shadow-sm text-slate-600  dark:text-slate-300"
              dir="rtl"
            >
              جاري تحميل المواقيت…
            </div>
          )}
          {error && (
            <div className="rounded-xl border dark:bg-slate-900 p-6 shadow-sm text-red-600 dark:border-slate-600 ">
              {error}
            </div>
          )}

          {timings && nextPrayer && (
            <div
              className="flex flex-col md:flex-row items-center justify-between gap-y-8 gap-x-8"
              dir="rtl"
            >
              <PrayerCard
                vr="ar"
                name="الفجر"
                time={timings.Fajr.split(" ")[0]}
                isNext={nextPrayer.name === "Fajr"}
                countdown={countdown}
              />

              <PrayerCard
                vr="ar"
                name="الظهر"
                time={timings.Dhuhr.split(" ")[0]}
                isNext={nextPrayer.name === "Dhuhr"}
                countdown={countdown}
              />

              <PrayerCard
                vr="ar"
                name="العصر"
                time={timings.Asr.split(" ")[0]}
                isNext={nextPrayer.name === "Asr"}
                countdown={countdown}
              />

              <PrayerCard
                vr="ar"
                name="المغرب"
                time={timings.Maghrib.split(" ")[0]}
                isNext={nextPrayer.name === "Maghrib"}
                countdown={countdown}
              />

              <PrayerCard
                vr="ar"
                name="العشاء"
                time={timings.Isha.split(" ")[0]}
                isNext={nextPrayer.name === "Isha"}
                countdown={countdown}
              />
            </div>
          )}
        </section>
      </div>

      <hr className="h-2 w-full " />

      <div className="container mx-auto max-w-5xl mt-8 pb-16 " dir="rtl">
        {week[0] && (
          <section className="grid gap-3 ">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              مواقيت الصلاة (7 أيام)
            </h2>
            <p className="text-base font-medium text-slate-900 dark:text-slate-100">
              مواقيت الصلاة في {headingCity} {week[0].date.hijri.month.ar}{" "}
              {week[0].date.hijri.year}، الفجر، الظهر، العصر، المغرب والعشاء. ما
              هو وقت الصلاة لشهر يوليو 2025 في {headingCity}؟
            </p>
            <WeeklyTable days={week} vr="ar" />
          </section>
        )}
      </div>

      <div className="container mx-auto max-w-5xl  pb-16 " dir="rtl">
        <section className="grid gap-3">
          <OtherCities
            vr="ar"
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

const prayerTimesMap = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Sunset: "غروب الشمس",
  Maghrib: "المغرب",
  Isha: "العشاء",
  Imsak: "الإمساك",
  Midnight: "منتصف الليل",
  Firstthird: "الثلث الأول",
  Lastthird: "الثلث الأخير",
};
