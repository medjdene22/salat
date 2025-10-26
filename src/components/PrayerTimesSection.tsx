import { useEffect, useState } from "react";
import PrayerCard from "@/components/prayer/PrayerCard";
import { formatHijri, getNextPrayer } from "@/lib/aladhan";
import type { TimingsResponse, Timings, NextPrayerInfo } from "@/lib/aladhan";

interface PrayerTimesSectionProps {
  vr: "ar" | "fr";
  headingCity: string;
  todayData: TimingsResponse | null;
  timings: Timings | null;
  tomorrowFajr: string | undefined;
  loading: boolean;
  error: string | null;
  translateDayToFrench?: (day: string) => string | null;
}

export default function PrayerTimesSection({
  vr,
  headingCity,
  todayData,
  timings,
  tomorrowFajr,
  loading,
  error,
  translateDayToFrench,
}: PrayerTimesSectionProps) {
  const [nextPrayer, setNextPrayer] = useState<NextPrayerInfo | null>(null);
  const [countdown, setCountdown] = useState<string>("");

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

  // Arabic version
  if (vr === "ar") {
    return (
      <section className="grid gap-8">
        <div className="flex flex-col md:flex-row-reverse md:items-end md:justify-between gap-2 text-right">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {`مواقيت الصلاة في ${headingCity}`}
          </h1>
          {todayData && (
            <p className="text-slate-900 dark:text-slate-100 font-medium">
              {todayData.data.date.hijri.weekday.ar}{" "}
              {formatHijri(todayData.data.date.hijri, "ar")}
            </p>
          )}
        </div>

        {loading && (
          <div
            className="rounded-xl border bg-white p-6 shadow-sm text-slate-600 dark:text-slate-300"
            dir="rtl"
          >
            جاري تحميل المواقيت…
          </div>
        )}

        {error && (
          <div className="rounded-xl border dark:bg-slate-900 p-6 shadow-sm text-red-600 dark:border-slate-600">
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
    );
  }

  // French version
  return (
    <section className="grid gap-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Horaires de prières à {headingCity}
        </h1>
        {todayData && (
          <p className="text-slate-900 font-medium dark:text-slate-100">
            {translateDayToFrench?.(todayData.data.date.gregorian.weekday.en)}{" "}
            {formatHijri(todayData.data.date.hijri, "en")},{" "}
            {todayData.data.date.readable}
          </p>
        )}
      </div>

      {loading && (
        <div className="rounded-xl border p-6 shadow-sm dark:text-slate-300">
          Chargement des horaires…
        </div>
      )}

      {error && (
        <div className="rounded-xl border dark:bg-slate-900 p-6 shadow-sm text-red-600 dark:border-slate-600">
          {error}
        </div>
      )}

      {timings && nextPrayer && (
        <div className="flex flex-col md:flex-row items-center justify-between gap-y-8 gap-x-8">
          <PrayerCard
            vr="fr"
            name="Fajr"
            time={timings.Fajr.split(" ")[0]}
            isNext={nextPrayer.name === "Fajr"}
            countdown={countdown}
          />
          <PrayerCard
            vr="fr"
            name="Dhuhr"
            time={timings.Dhuhr.split(" ")[0]}
            isNext={nextPrayer.name === "Dhuhr"}
            countdown={countdown}
          />
          <PrayerCard
            vr="fr"
            name="Asr"
            time={timings.Asr.split(" ")[0]}
            isNext={nextPrayer.name === "Asr"}
            countdown={countdown}
          />
          <PrayerCard
            vr="fr"
            name="Maghrib"
            time={timings.Maghrib.split(" ")[0]}
            isNext={nextPrayer.name === "Maghrib"}
            countdown={countdown}
          />
          <PrayerCard
            vr="fr"
            name="Isha"
            time={timings.Isha.split(" ")[0]}
            isNext={nextPrayer.name === "Isha"}
            countdown={countdown}
          />
        </div>
      )}
    </section>
  );
}
