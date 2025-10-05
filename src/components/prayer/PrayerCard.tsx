export default function PrayerCard({
  name,
  time,
  isNext = false,
  countdown,
  vr,
}: {
  name: string;
  time: string;
  isNext?: boolean;
  countdown: string;
  vr: "fr" | "ar";
}) {
  if (isNext) {
    return (
      <div className="rounded-xl hover:scale-105 transition-all duration-300  bg-lime-600 px-4 md:px-5 cursor-pointer py-2 md:py-3 text-neutral-50 text-center  flex flex-col justify-center  w-2/3 sm:w-2/6 gap-y-1.5 shadow-xl shadow-black/15">
        <div className="flex items-center justify-center whitespace-nowrap">
          <p className="text-lg font-medium">
            {vr === "fr" ? "Prochaine Prière" : "الصلاة القادمة"}&nbsp;
          </p>
          <h3 className="text-xl font-bold ">{": " + name}</h3>
        </div>
        <div className="text-2xl md:text-3xl font-mono font-bold  ">
          {countdown}
        </div>

        <div className="text-lg font-mono font-bold  ">{time}</div>
      </div>
    );
  }
  return (
    <div className="rounded-xl border hover:scale-105 transition-all duration-300   bg-[#eef5fd] dark:bg-gray-900 hover:bg-blue-100 dark:hover:bg-slate-900  cursor-pointer p-4 md:p-5 shadow-sm flex flex-col items-center w-1/3 sm:w-1/6">
      <div className="text-base font-medium text-slate-900 dark:text-slate-100">
        {name}
      </div>
      <div className="mt-1 text-xl font-medium tracking-tight text-slate-900 tabular-nums dark:text-slate-100">
        {time}
      </div>
    </div>
  );
}
