import { formatHijri, type CalendarDay } from "@/lib/aladhan";
import { cn } from "@/lib/utils";
import { translateDayToFrench } from "@/routes";

export default function WeeklyTable({
  days,
  vr,
}: {
  days: CalendarDay[];
  vr: "en" | "ar";
}) {
  return (
    <div className="mt-6 overflow-auto">
      <table
        className={cn(
          "min-w-full border-separate border-spacing-y-3",
          vr === "en" ? "text-left " : "text-right ",
        )}
      >
        <thead className="text-slate-900 dark:text-slate-100 text-base font-bold">
          <tr>
            <th className="px-4 py-3 text-neutral-400 dark:text-neutral-300">
              {vr === "en" ? "DATE" : "التاريخ"}
            </th>
            <th className="px-4 py-3"> {vr === "en" ? "Fajr" : "الفجر"}</th>
            <th className="px-4 py-3"> {vr === "en" ? "Dhuhr" : "الظهر"}</th>
            <th className="px-4 py-3"> {vr === "en" ? "Asr" : "العصر"}</th>
            <th className="px-4 py-3">{vr === "en" ? "Maghrib" : "المغرب"}</th>
            <th className="px-4 py-3"> {vr === "en" ? "Isha" : "العشاء"}</th>
          </tr>
        </thead>

        <tbody className="text-sm font-medium bg-slate-50">
          {days.map((d, i) => (
            <tr key={i} className="group cursor-pointer">
              <td
                className={cn(
                  "px-4 py-3 text-slate-700 dark:text-slate-400 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100 dark:border-neutral-500 dark:bg-slate-950 dark:group-hover:bg-slate-900  bg-white group-hover:bg-slate-100",
                  vr === "en"
                    ? " first:border-l last:border-r first:rounded-l-lg"
                    : " first:border-r first:rounded-r-lg",
                )}
              >
                {vr === "en" ? (
                  <>
                    <p>
                      {translateDayToFrench(d.date.gregorian.weekday.en) +
                        " " +
                        formatHijri(d.date.hijri, vr)}
                      ,
                    </p>
                    <p>{d.date.readable}</p>
                  </>
                ) : (
                  <>
                    <p>
                      {d.date.hijri.weekday.ar +
                        " " +
                        formatHijri(d.date.hijri, vr)}
                      ,
                    </p>
                    <p>
                      {new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
                        day: "2-digit",
                        month: "long", // Arabic month
                        year: "numeric",
                      }).format(new Date(Number(d.date.timestamp) * 1000))}
                    </p>
                  </>
                )}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 dark:text-slate-100 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100 dark:border-neutral-500 dark:bg-slate-950 dark:group-hover:bg-slate-900 ">
                {d.timings.Fajr.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 dark:text-slate-100 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100 dark:border-neutral-500 dark:bg-slate-950 dark:group-hover:bg-slate-900 ">
                {d.timings.Dhuhr.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 dark:text-slate-100 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100 dark:border-neutral-500 dark:bg-slate-950 dark:group-hover:bg-slate-900 ">
                {d.timings.Asr.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 dark:text-slate-100 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100 dark:border-neutral-500 dark:bg-slate-950 dark:group-hover:bg-slate-900 ">
                {d.timings.Maghrib.split(" ")[0]}
              </td>

              <td
                className={cn(
                  "px-4 py-3 tabular-nums text-slate-900 dark:text-slate-100 border-t border-b border-neutral-400  bg-white group-hover:bg-slate-100 dark:border-neutral-500 dark:bg-slate-950 dark:group-hover:bg-slate-900 ",
                  vr === "en"
                    ? "last:border-r last:rounded-r-lg"
                    : "last:border-l first:border-r last:rounded-l-lg",
                )}
              >
                {d.timings.Isha.split(" ")[0]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
