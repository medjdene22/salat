"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Sun, Sunset, Eclipse, Sunrise, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
} from "@/components/ui/select";

import { Card } from "@/components/ui/card";

import type { ApiResponse } from "@/lib/types";

interface PrayerTime {
  name: string;
  time: string;
  icon: React.ReactNode;
  isNext?: boolean;
}

interface CityData {
  name: string;
  apiCity: string;
  country: string;
}

const cities: CityData[] = [
  { name: "Alger", apiCity: "Algiers", country: "Algeria" },
  { name: "Annaba", apiCity: "Annaba", country: "Algeria" },
  { name: "Tizi Ouzou", apiCity: "Tizi Ouzou", country: "Algeria" },
  { name: "Constantine", apiCity: "Constantine", country: "Algeria" },
  { name: "Tindouf", apiCity: "Tindouf", country: "Algeria" },
  { name: "Oran", apiCity: "Oran", country: "Algeria" },
  { name: "Ouargla", apiCity: "Ouargla", country: "Algeria" },

  { name: "Adrar", apiCity: "Adrar", country: "Algeria" },
  { name: "Aïn Defla", apiCity: "Ain Defla", country: "Algeria" },
  { name: "Aïn Témouchent", apiCity: "Ain Temouchent", country: "Algeria" },
  { name: "Batna", apiCity: "Batna", country: "Algeria" },

  { name: "Béchar", apiCity: "Bechar", country: "Algeria" },
  { name: "Béjaïa", apiCity: "Bejaia", country: "Algeria" },
  { name: "Béni Abbès", apiCity: "Beni Abbes", country: "Algeria" },
  { name: "Biskra", apiCity: "Biskra", country: "Algeria" },
  { name: "Blida", apiCity: "Blida", country: "Algeria" },

  {
    name: "Bordj Badji Mokhtar",
    apiCity: "Bordj Badji Mokhtar",
    country: "Algeria",
  },
  {
    name: "Bordj Bou Arréridj",
    apiCity: "Bordj Bou Arreridj",
    country: "Algeria",
  },
  { name: "Bouira", apiCity: "Bouira", country: "Algeria" },
  { name: "Boumerdès", apiCity: "Boumerdes", country: "Algeria" },
  { name: "Chlef", apiCity: "Chlef", country: "Algeria" },
  { name: "Djelfa", apiCity: "Djelfa", country: "Algeria" },
  { name: "Djanet", apiCity: "Djanet", country: "Algeria" },
  { name: "El Bayadh", apiCity: "El Bayadh", country: "Algeria" },
  { name: "El Meghaier", apiCity: "El Meghaier", country: "Algeria" },
  { name: "El Menia", apiCity: "El Menia", country: "Algeria" },
  { name: "El Oued", apiCity: "El Oued", country: "Algeria" },
  { name: "El Tarf", apiCity: "El Tarf", country: "Algeria" },
  { name: "Ghardaïa", apiCity: "Ghardaia", country: "Algeria" },
  { name: "Guelma", apiCity: "Guelma", country: "Algeria" },
  { name: "Illizi", apiCity: "Illizi", country: "Algeria" },
  { name: "In Guezzam", apiCity: "In Guezzam", country: "Algeria" },
  { name: "In Salah", apiCity: "In Salah", country: "Algeria" },
  { name: "Jijel", apiCity: "Jijel", country: "Algeria" },
  { name: "Khenchela", apiCity: "Khenchela", country: "Algeria" },
  { name: "Laghouat", apiCity: "Laghouat", country: "Algeria" },
  { name: "Mascara", apiCity: "Mascara", country: "Algeria" },
  { name: "Médéa", apiCity: "Medea", country: "Algeria" },
  { name: "Mila", apiCity: "Mila", country: "Algeria" },
  { name: "Mostaganem", apiCity: "Mostaganem", country: "Algeria" },
  { name: "Msila", apiCity: "Msila", country: "Algeria" },
  { name: "Naâma", apiCity: "Naama", country: "Algeria" },
  { name: "Oum El Bouaghi", apiCity: "Oum El Bouaghi", country: "Algeria" },
  { name: "Ouled Djellal", apiCity: "Ouled Djellal", country: "Algeria" },
  { name: "Relizane", apiCity: "Relizane", country: "Algeria" },
  { name: "Saïda", apiCity: "Saida", country: "Algeria" },
  { name: "Sétif", apiCity: "Setif", country: "Algeria" },
  { name: "Sidi Bel Abbès", apiCity: "Sidi Bel Abbes", country: "Algeria" },
  { name: "Skikda", apiCity: "Skikda", country: "Algeria" },
  { name: "Souk Ahras", apiCity: "Souk Ahras", country: "Algeria" },
  { name: "Tamanrasset", apiCity: "Tamanrasset", country: "Algeria" },
  { name: "Tébessa", apiCity: "Tebessa", country: "Algeria" },
  { name: "Tiaret", apiCity: "Tiaret", country: "Algeria" },
  { name: "Tipaza", apiCity: "Tipaza", country: "Algeria" },
  { name: "Tissemsilt", apiCity: "Tissemsilt", country: "Algeria" },
  { name: "Tlemcen", apiCity: "Tlemcen", country: "Algeria" },
  { name: "Timimoun", apiCity: "Timimoun", country: "Algeria" },
  { name: "Touggourt", apiCity: "Touggourt", country: "Algeria" },
];

export default function PrayerTimes() {
  const [selectedCity, setSelectedCity] = useState<CityData>(cities[0]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState<{
    name: string;
    timeLeft: string;
  } | null>(null);
  const [prayerData, setPrayerData] = useState<ApiResponse["data"] | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPrayerTimes = async (city: CityData) => {
    try {
      // setLoading(true);
      setError(null);

      const today = new Date();
      const dateStr = `${today.getDate().toString().padStart(2, "0")}-${(today.getMonth() + 1).toString().padStart(2, "0")}-${today.getFullYear()}`;

      const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity/${dateStr}?city=${encodeURIComponent(city.apiCity)}&country=${encodeURIComponent(city.country)}&method=19`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch prayer times");
      }

      const data: ApiResponse = await response.json();

      if (data.code !== 200) {
        throw new Error("API returned error");
      }

      setPrayerData(data.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch prayer times",
      );
      console.error("Error fetching prayer times:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrayerTimes(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!prayerData) return;

    const calculateNextPrayer = () => {
      const now = new Date();
      const currentTimeStr = now.toTimeString().slice(0, 5);

      const prayerTimes = [
        { name: "Fajr", time: prayerData.timings.Fajr },
        { name: "Dhuhr", time: prayerData.timings.Dhuhr },
        { name: "Asr", time: prayerData.timings.Asr },
        { name: "Maghrib", time: prayerData.timings.Maghrib },
        { name: "Isha", time: prayerData.timings.Isha },
      ];

      for (const prayer of prayerTimes) {
        if (prayer.time > currentTimeStr) {
          const [hours, minutes] = prayer.time.split(":").map(Number);
          const prayerTime = new Date();
          prayerTime.setHours(hours, minutes, 0, 0);

          const diff = prayerTime.getTime() - now.getTime();
          const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
          const minutesLeft = Math.floor(
            (diff % (1000 * 60 * 60)) / (1000 * 60),
          );
          const secondsLeft = Math.floor((diff % (1000 * 60)) / 1000);

          setNextPrayer({
            name: prayer.name,
            timeLeft: `${hoursLeft.toString().padStart(2, "0")}:${minutesLeft.toString().padStart(2, "0")}:${secondsLeft.toString().padStart(2, "0")}`,
          });
          return;
        }
      }

      // If no prayer left today, next is Fajr tomorrow
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const [hours, minutes] = prayerData.timings.Fajr.split(":").map(Number);
      tomorrow.setHours(hours, minutes, 0, 0);

      const diff = tomorrow.getTime() - now.getTime();
      const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
      const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secondsLeft = Math.floor((diff % (1000 * 60)) / 1000);

      setNextPrayer({
        name: "Fajr",
        timeLeft: `${hoursLeft.toString().padStart(2, "0")}:${minutesLeft.toString().padStart(2, "0")}:${secondsLeft.toString().padStart(2, "0")}`,
      });
    };

    calculateNextPrayer();
  }, [currentTime, prayerData]);

  const prayerTimes: PrayerTime[] = prayerData
    ? [
        {
          name: "Fajr",
          time: prayerData.timings.Fajr,
          icon: <Sunset className="w-4 h-4" />,
          isNext: nextPrayer?.name === "Fajr",
        },
        {
          name: "Dhuhr",
          time: prayerData.timings.Dhuhr,
          icon: <Sun className="w-4 h-4" />,
          isNext: nextPrayer?.name === "Dhuhr",
        },
        {
          name: "Asr",
          time: prayerData.timings.Asr,
          icon: <Eclipse className="w-4 h-4" />,
          isNext: nextPrayer?.name === "Asr",
        },
        {
          name: "Maghrib",
          time: prayerData.timings.Maghrib,
          icon: <Sunrise className="w-4 h-4" />,
          isNext: nextPrayer?.name === "Maghrib",
        },
        {
          name: "Isha",
          time: prayerData.timings.Isha,
          icon: <Moon className="w-4 h-4" />,
          isNext: nextPrayer?.name === "Isha",
        },
      ]
    : [];

  const formatIslamicDate = () => {
    if (!prayerData) return "Chargement...";

    const hijri = prayerData.date.hijri;
    return `${hijri.weekday.ar},  ${hijri.day} ${hijri.month.ar} ${hijri.year}`;
  };

  const formatDate = () => {
    if (!prayerData) return "Chargement...";

    const gregorian = prayerData.date.gregorian;
    return `${gregorian.weekday.en}, ${gregorian.month.en} ${gregorian.day}, ${gregorian.year}`;
  };

  if (loading) {
    return (
      <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900 border-0">
        <div className="relative p-6">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">
              Chargement des horaires de prière...
            </p>
          </div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="relative overflow-hidden bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 border-0">
        <div className="relative p-6">
          <div className="text-center">
            <p className="text-red-600 dark:text-red-400 mb-4">
              Erreur: {error}
            </p>
            <Button
              onClick={() => fetchPrayerTimes(selectedCity)}
              variant="outline"
            >
              Réessayer
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900 border-0">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/islamic-geometric-pattern.png')] bg-cover bg-center" />
      </div>

      <div className="relative p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column - Header and Countdown */}
          <div className="flex flex-col justify-between px-10">
            <div>
              <div className="flex flex-col md:flex-row items-center gap-1 mb-2 ">
                <span className="text-lg md:text-2xl  font-bold text-sky-900">
                  Prayer times at
                </span>
                <Select
                  value={selectedCity.apiCity} // control by apiCity (unique, safe string)
                  onValueChange={(value) => {
                    const city = cities.find((c) => c.apiCity === value);
                    if (city) setSelectedCity(city);
                  }}
                >
                  <SelectTrigger className="group pl-2 h-auto text-xl md:text-2xl font-bold bg-sky-50 text-blue-600 group-hover:text-blue-900 cursor-pointer">
                    {selectedCity.name}
                  </SelectTrigger>

                  <SelectContent className="min-w-40 h-96 sm:h-72">
                    <SelectGroup>
                      <SelectLabel>Popular cities</SelectLabel>
                      {cities.slice(0, 7).map((city) => (
                        <SelectItem
                          key={city.apiCity}
                          value={city.apiCity}
                          className="cursor-pointer text-lg font-semibold text-sky-900 hover:text-blue-900"
                        >
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>

                    <SelectGroup>
                      <SelectSeparator />
                      {cities.slice(7).map((city) => (
                        <SelectItem
                          key={city.apiCity}
                          value={city.apiCity}
                          className="cursor-pointer text-lg font-semibold text-sky-800"
                        >
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="inline-flex flex-col sm:flex-row ">
                <p className="text-lg font-semibold text-sky-900">
                  {formatIslamicDate()}
                </p>
                <span className="m-1 text-lg font-bold text-sky-900 hidden sm:block">
                  {" "}
                  -{" "}
                </span>
                <p className="text-lg font-semibold text-sky-900">
                  {formatDate()}
                </p>
              </div>
            </div>

            {nextPrayer && (
              <div className="hidden md:block space-y-2">
                <p className="text-6xl font-mono font-bold text-blue-600">
                  {nextPrayer.timeLeft}
                </p>
                <p className="text-lg font-bold text-blue-950 pl-3">
                  until the call to{" "}
                  <span className="text-xl font-bold text-blue-600 pl-1">
                    {nextPrayer.name}
                  </span>{" "}
                  prayer
                </p>
              </div>
            )}
          </div>

          {/* Right Column - Prayer Times */}
          <div>
            <ul className="space-y-2">
              {prayerTimes.map((prayer) => (
                <li
                  key={prayer.name}
                  className={`flex items-center justify-between p-3 transition-colors border-b-3 border-blue-900 ${
                    prayer.isNext
                      ? "bg-primary/10 rounded-lg"
                      : "border-b-3 border-blue-900"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-2 rounded-full font-bold text-blue-900 `}
                    >
                      {prayer.icon}
                    </div>
                    <span
                      className={`font-bold text-xl ${prayer.isNext ? "font-extrabold text-blue-700" : "text-blue-900"}`}
                    >
                      {prayer.name}
                    </span>
                  </div>
                  <span
                    className={`font-bold text-xl ${prayer.isNext ? "font-extrabold text-blue-700" : "text-blue-900"}`}
                  >
                    {prayer.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile Countdown */}
        {nextPrayer && (
          <div className="md:hidden mt-10 text-center p-4 bg-background/50 rounded-lg space-y-2">
            <p className="text-2xl font-mono font-bold text-blue-600">
              {nextPrayer.timeLeft}
            </p>
            <p className="text-lg font-bold text-blue-950 pl-3">
              until the call to{" "}
              <span className="text-xl font-bold text-blue-600 pl-1">
                {nextPrayer.name}
              </span>{" "}
              prayer
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
