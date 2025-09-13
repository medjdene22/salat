import { formatHijri, type CalendarDay } from "@/lib/aladhan";
import { translateDayToFrench } from "@/routes";

export default function WeeklyTable({ days }: { days: CalendarDay[] }) {
  return (
    <div className="mt-6 overflow-auto">
      <table className="min-w-full text-left border-separate border-spacing-y-3">
        <thead className="text-slate-900 text-base font-bold">
          <tr>
            <th className="px-4 py-3 text-neutral-400">DATE</th>
            <th className="px-4 py-3">Fajr</th>
            <th className="px-4 py-3">Dhuhr</th>
            <th className="px-4 py-3">Asr</th>
            <th className="px-4 py-3">Maghrib</th>
            <th className="px-4 py-3">Isha</th>
          </tr>
        </thead>

        <tbody className="text-sm font-medium bg-slate-50">
          {days.map((d, i) => (
            <tr key={i} className="group cursor-pointer">
              <td className="px-4 py-3 text-slate-700 border-t border-b border-neutral-400 first:border-l last:border-r first:rounded-l-lg bg-white group-hover:bg-slate-100">
                <p>
                  {translateDayToFrench(d.date.gregorian.weekday.en)}{" "}
                  {formatHijri(d.date.hijri)},
                </p>
                <p>{d.date.readable}</p>
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100">
                {d.timings.Fajr.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100">
                {d.timings.Dhuhr.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100">
                {d.timings.Asr.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 border-t border-b border-neutral-400 bg-white group-hover:bg-slate-100">
                {d.timings.Maghrib.split(" ")[0]}
              </td>

              <td className="px-4 py-3 tabular-nums text-slate-900 border-t border-b border-neutral-400 last:border-r last:rounded-r-lg bg-white group-hover:bg-slate-100">
                {d.timings.Isha.split(" ")[0]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
