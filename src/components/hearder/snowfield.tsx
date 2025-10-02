import { Search } from "lucide-react";
import { Input } from "../ui/input";

export default function Snowfield({
  lang,
  serach,
}: {
  lang: "fr" | "ar";
  serach: (query: string) => void;
}) {
  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    const input = document.getElementById(
      "snowfield-search",
    ) as HTMLInputElement;
    const query = input.value.trim();

    serach(query);
  };

  return (
    <div className="search py-1 px-2">
      <form
        className="relative"
        onSubmit={handleSubmit}
        onChange={handleSubmit}
      >
        <Input
          id="snowfield-search"
          type="text"
          placeholder={
            lang === "ar" ? "البحث في الأخبار..." : "Rechercher une news"
          }
          // value={searchQuery}
          // onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-100 border-neutral-800 border focus:border-blue-500  text-gray-700 dark:bg-gray-900 dark:text-gray-300 rounded-lg px-4 py-5 pl-10  focus:outline-none focus:ring-0 focus:ring-blue-500 focus:bg-white dark:focus:bg-gray-800 dark:focus:text-white"
        />
        <button
          type="submit"
          className="absolute left-2 top-1/2 -translate-y-1/2
                           p-1.5 rounded-full
                           text-gray-400 hover:text-gray-600 dark:hover:text-gray-200
                           cursor-pointer
                           transition-colors duration-200
                           hover:bg-neutral-200 dark:hover:bg-neutral-700
                           active:bg-neutral-300 dark:active:bg-neutral-600
                           "
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
