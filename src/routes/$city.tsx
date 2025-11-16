import { createFileRoute } from "@tanstack/react-router";
import CitySelector from "@/components/prayer/CitySelector";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchCalendarByCity,
  fetchTimingsByCity,
  toDDMMYYYY,
  type CalendarDay,
  type Timings,
  type TimingsResponse,
} from "@/lib/aladhan";

import WeeklyTable from "@/components/prayer/WeeklyTable";
import OtherCities, {
  CITIES,
  CityKeys,
  type CityKey,
} from "@/components/prayer/OtherCities";
import Cookies from "js-cookie";
import { useSharedState } from "@/hooks/SharedStateContext";
import PrayerTimesSection from "@/components/PrayerTimesSection";
import { useNavigate } from "@tanstack/react-router";
export const Route = createFileRoute("/$city")({
  component: RouteComponent,
  head: ({ params: { city } }) => {
    const cityName =
      CITIES[CityKeys.indexOf(city) !== -1 ? (city as CityKey) : "alger"].ar;
    const today = new Date();
    const hijriDate = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-nu-latn", {
      month: "long",
      year: "numeric",
    })
      .format(today)
      .replace("هـ", "")
      .trim();
    console.log(hijriDate);

    return {
      meta: [
        {
          title: `مواقيت الصلاة في ${cityName}`,
        },
        {
          name: "description",
          content: `مواقيت الصلاة في ${cityName} ${hijriDate}، الفجر، الظهر، العصر، المغرب والعشاء. ما هو وقت الصلاة لشهر  ${hijriDate} في ${cityName}`,
        },
      ],
    };
  },
});

function RouteComponent() {
  const [country, _] = useState("Algeria");
  const { city, setCity } = useSharedState();

  const pathCity = Route.useParams().city;
  if (CityKeys.indexOf(pathCity) !== -1) {
    console.log(pathCity);
    Cookies.set("city", pathCity);
    setCity(pathCity as CityKey);
  }

  const [cityserch, setCitySearch] = useState(Cookies.get("city") ?? "Algiers");

  const [todayData, setTodayData] = useState<TimingsResponse | null>(null);
  const [tomorrowFajr, setTomorrowFajr] = useState<string | undefined>(
    undefined,
  );
  const [week, setWeek] = useState<CalendarDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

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

  return (
    <main className="min-h-screen   font-family-Kufi" key={"ar" + city}>
      <div className="container mx-auto max-w-5xl mt-5 pb-2">
        {/* Location search */}
        {/*<section className="flex items-center justify-center gap-8">*/}
        <CitySelector
          vr="ar"
          country={country}
          city={cityserch}
          onChange={(next) => {
            console.log("handleCitySelect", next.city);

            navigate({ to: "/$city", params: { city: next.city } });
          }}
        />
      </div>

      <hr className="h-2 w-full " dir="rtl" />
      <div className="container mx-auto max-w-5xl mt-5 bg-[url('/download.png')] bg-contain bg-no-repeat bg-right h-full pb-16">
        {/* Main prayer times */}
        <PrayerTimesSection
          vr="ar"
          headingCity={headingCity}
          todayData={todayData}
          timings={timings}
          tomorrowFajr={tomorrowFajr}
          loading={loading}
          error={error}
        />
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
              هو وقت الصلاة لشهر {week[0].date.hijri.month.ar}{" "}
              {week[0].date.hijri.year} في {headingCity}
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
              // setCity(next.city);
              // setCitySearch(next.city);
              setCity(next.city);
              // window.scrollTo({ top: 0, behavior: "smooth" });

              // navigate({ to: "/$city", params: { city: next.city } });

              // console.log(city);
            }}
          />
        </section>
      </div>
    </main>
  );
}
