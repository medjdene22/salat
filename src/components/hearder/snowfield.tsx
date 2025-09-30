import { Search } from 'lucide-react'

export default function Snowfield({ lang }: { lang: 'fr' | 'ar' }) {
  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault()
    const input = document.getElementById(
      'snowfield-search',
    ) as HTMLInputElement
    const query = input.value.trim()

    if (query) {
      const targetUrl = `https://ana.fibladi.com/${lang}/search/?q=${encodeURIComponent(
        query,
      )}&l=${lang}&type=news`

      window.location.href = targetUrl
    }
  }

  return (
    <div className="search mt-1">
      <form className="relative" onSubmit={handleSubmit}>
        <input
          id="snowfield-search"
          type="text"
          placeholder={
            lang === 'ar' ? 'البحث في الأخبار...' : 'Rechercher une news'
          }
          // value={searchQuery}
          // onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-gray-100  text-gray-700 dark:bg-gray-900 dark:text-gray-300 rounded-lg px-4 py-2 pl-10  focus:outline-none focus:ring-0 focus:ring-blue-500 focus:bg-white dark:focus:bg-gray-800 dark:focus:text-white"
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
  )
}
