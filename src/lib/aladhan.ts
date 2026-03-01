export type Timings = {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Sunrise?: string;
};

export interface TimingsResponse {
  code: number;
  status: string;
  data: {
    timings: Timings;
    date: {
      timestamp: string;

      readable: string;
      timestamp: string;
      gregorian: {
        date: string; // DD-MM-YYYY
        weekday: { en: string };
      };
      hijri: {
        date: string; // DD-MM-YYYY
        day: string;
        month: { en: string; ar: string; number: number };
        year: string;
        weekday: { en: string; ar?: string };
      };
    };
    meta: {
      timezone: string;
      method: { id: number; name: string };
    };
  };
}

export interface CalendarDay {
  date: {
    readable: string;
    timestamp: string;
    gregorian: {
      date: string; // DD-MM-YYYY
      weekday: { en: string };
      month: { en: string };
      year: string;
    };
    hijri: {
      date: string; // DD-MM-YYYY
      day: string;
      month: { en: string; ar: string; number: number };
      year: string;
      weekday: { en: string; ar?: string };
    };
  };
  timings: Timings;
}

export interface CalendarResponse {
  code: number;
  status: string;
  data: CalendarDay[];
}

// const BASE = "https://betaapiana.fibladi.com/api/proxy/" + "https://api.aladhan.com/v1";
const BASE = import.meta.env.VITE_BACKEND;

export async function fetchTimingsByCity(
  date: string,
  city: string,
  country: string,
  method = 19,
): Promise<TimingsResponse> {
  const url = `${BASE}/timingsByCity/${encodeURIComponent(date)}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch timings: ${res.status}`);
  return res.json();
}

export async function fetchCalendarByCity(
  month: number,
  year: number,
  city: string,
  country: string,
  method = 19,
): Promise<CalendarResponse> {
  const url = `${BASE}/calendarByCity/${year}/${month}?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch calendar: ${res.status}`);
  return res.json();
}

export function formatHijri(
  h: TimingsResponse["data"]["date"]["hijri"],
  vr: "en" | "ar", // ✅ only valid keys
): string {
  const day = h.day;
  const month = h.month[vr];
  const year = h.year;
  return `${day} ${month} ${year}`;
}

export function toDDMMYYYY(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export interface NextPrayerInfo {
  name: PrayerName;
  time: string;
  isNextDay: boolean;
  remainingTime: string;
  remainingMinutes: number;
  remainingSeconds: number;
}

export function getNextPrayer(
  timings: Timings,
  tomorrowFajr?: string,
  currentTime: Date = new Date(),
): NextPrayerInfo {
  const prayerTimes: Array<{ name: PrayerName; time: string }> = [
    { name: "Fajr", time: timings.Fajr.split(" ")[0] },
    { name: "Dhuhr", time: timings.Dhuhr.split(" ")[0] },
    { name: "Asr", time: timings.Asr.split(" ")[0] },
    { name: "Maghrib", time: timings.Maghrib.split(" ")[0] },
    { name: "Isha", time: timings.Isha.split(" ")[0] },
  ];

  const currentTimeStr = currentTime.toTimeString().substring(0, 5); // HH:MM format

  // Helper function to calculate remaining time
  const calculateRemainingTime = (
    prayerTime: string,
    isNextDay: boolean = false,
  ) => {
    const [prayerHour, prayerMinute] = prayerTime.split(":").map(Number);

    let targetTime = new Date(currentTime);
    if (isNextDay) {
      targetTime.setDate(targetTime.getDate() + 1);
    }
    targetTime.setHours(prayerHour, prayerMinute, 0, 0);

    const timeDiff = targetTime.getTime() - currentTime.getTime();
    const totalSeconds = Math.floor(timeDiff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;

    let remainingTimeStr = "";
    if (hours > 0) {
      remainingTimeStr = `${hours}h ${minutes}min`;
    } else {
      remainingTimeStr = `${minutes}min`;
    }

    return {
      remainingTime: remainingTimeStr,
      remainingMinutes: totalMinutes,
      remainingSeconds: totalSeconds,
    };
  };

  // Find next prayer today
  for (const prayer of prayerTimes) {
    if (prayer.time > currentTimeStr) {
      const { remainingTime, remainingMinutes, remainingSeconds } =
        calculateRemainingTime(prayer.time);
      return {
        name: prayer.name,
        time: prayer.time,
        isNextDay: false,
        remainingTime,
        remainingMinutes,
        remainingSeconds,
      };
    }
  }

  // If no prayer is left today, next prayer is tomorrow's Fajr
  const nextFajrTime =
    tomorrowFajr?.split(" ")[0] || timings.Fajr.split(" ")[0];
  const { remainingTime, remainingMinutes, remainingSeconds } =
    calculateRemainingTime(nextFajrTime, true);

  return {
    name: "Fajr",
    time: nextFajrTime,
    isNextDay: true,
    remainingTime,
    remainingMinutes,
    remainingSeconds,
  };
}

export async function getToday({
  city,
  country,
}: {
  city: string;
  country: string;
}) {
  const today = new Date();
  const dateStr = toDDMMYYYY(today);
  const [t1, t2] = await Promise.all([
    fetchTimingsByCity(dateStr, city, country, 19),
    fetchTimingsByCity(
      toDDMMYYYY(
        new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
      ),
      city,
      country,
      19,
    ),
  ]);
  return [t1, t2];
}

export async function getWeek({
  city,
  country,
}: {
  city: string;
  country: string;
}) {
  const today = new Date();
  const dateStr = toDDMMYYYY(today);

  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  const daysInCurrentMonth = new Date(currentYear, currentMonth, 0).getDate();
  const todayDateNum = today.getDate();
  const remainingDays = daysInCurrentMonth - todayDateNum; // include today

  const fetches = [
    fetchCalendarByCity(currentMonth, currentYear, city, country, 19),
  ];
  if (remainingDays < 8) {
    //     const nextMonth = currentMonth +1 % 12;
    const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
    const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;
    fetches.push(fetchCalendarByCity(nextMonth, nextYear, city, country, 19));
  }

  const results = await Promise.all(fetches);
  const combinedCal = results.flatMap((r) => r.data);

  // Build 7-day window starting today
  const idxStart = combinedCal.findIndex(
    (d) => d.date.gregorian.date === dateStr,
  );
  const days: CalendarDay[] =
    idxStart >= 0
      ? combinedCal.slice(idxStart, idxStart + 7)
      : combinedCal.slice(0, 7);
  return { days };
}
