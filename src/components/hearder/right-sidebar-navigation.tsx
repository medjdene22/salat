import SidebarNavigation from './sidebarNavigation'
import Aside from '../aside'
import { useIsFr } from '@/hooks/use-is-fr'
import Snowfield from './snowfield'
import LangSwitch from './lang-switch'
import SwitchDarkMode from '@/shared/SwitchDarkMode'

const AsideSidebarNavigation = () => {
  const navigationMenu = [
    {
      id: 10,
      name: 'Accueil news',
      href: '/news/fr',
    },
    {
      id: 1,
      name: 'Fibladi +',
      href: '/news/fr/fibladiplus',
    },
    {
      id: 2,
      name: 'Info ',
      href: '/news/fr/info-algerie',
    },
    {
      id: 3,
      name: 'Economie',
      href: '/news/fr/economie',
    },
    {
      id: 4,
      name: 'Télécoms / TIC ',
      href: '/news/fr/telecoms-tic',
    },
    {
      id: 5,
      name: 'Sport ',
      href: '/news/fr/sport',
    },
    {
      id: 6,
      name: 'Santé ',
      href: '/news/fr/sante',
    },
    {
      id: 7,
      name: 'Automobile / Transport ',
      href: '/news/fr/automobile-transport',
    },
    {
      id: 0,
      name: '',
      href: '',
    },
    {
      id: 8,
      name: 'Trending ',
      href: '/news/fr/trending',
    },
    {
      id: 9,
      name: 'Dernières News',
      href: '/news/fr/dernieres-actualites',
    },
  ]

  const navigationMenuAr = [
    {
      id: 10,
      name: 'الرئيسية الأخبار',
      href: '/news',
    },
    {
      id: 1,
      name: '+ في بلادي',
      href: '/news/plus',
    },
    {
      id: 2,
      name: 'أخبار ',
      href: '/news/أخبار-الجزائر/',
    },
    {
      id: 3,
      name: 'اقتصاد',
      href: '/news/اقتصاد/',
    },
    {
      id: 4,
      name: 'تكنولوجيا و علوم',
      href: '/news/تكنولوجيا-و-علوم/',
    },
    {
      id: 5,
      name: 'رياضة ',
      href: '/news/رياضة/',
    },
    {
      id: 6,
      name: 'صحة ',
      href: '/news/صحة/',
    },
    {
      id: 7,
      name: 'نقل و سيارات',
      href: '/news/نقل-و-سيارات/',
    },
    {
      id: 0,
      name: '',
      href: '',
    },
    {
      id: 8,
      name: 'الأكثر رواجًا ',
      href: '/news/trending',
    },
    {
      id: 9,
      name: 'آخر أخبار الصحافة',
      href: '/news/آخر-الأخبار/',
    },
  ]

  const isFR = useIsFr()

  return (
    <Aside
      openFrom={isFR ? 'right' : 'left'}
      type="sidebar-navigation"
      logoOnHeading
      contentMaxWidthClassName="max-w-md"
      isFr={isFR}
    >
      <div className="flex h-full flex-col" dir={isFR ? 'ltr' : 'rtl'}>
        <Snowfield lang={isFR ? 'fr' : 'ar'} />
        <div className="hidden-scrollbar flex-1 overflow-x-hidden overflow-y-auto py-3">
          <SidebarNavigation
            data={isFR ? navigationMenu : navigationMenuAr}
            title={isFR ? 'Catégories' : ''}
          />
          <div className="flex items-center justify-between gap-x-2.5 ">
            <SwitchDarkMode />
            <LangSwitch />
          </div>
        </div>
      </div>
    </Aside>
  )
}

export default AsideSidebarNavigation
