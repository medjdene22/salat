import SidebarNavigation from './sidebarNavigation'
import Aside from '../aside'
import { useIsFr } from '@/hooks/use-is-fr'
import LangSwitch from './lang-switch'
import SwitchDarkMode from '@/shared/SwitchDarkMode'
import Avatar from '@/shared/Avatar'
import { getUserInfo } from '@/config'

const LeftSidebarNavigation = () => {
  const navigationMenu = [
    {
      id: 1,
      name: 'Fibiladi',
      href: 'https://ana.fibladi.com/fr',
    },
    {
      id: 2,
      name: 'Accueil news',
      href: '/news/fr',
    },
    {
      id: 3,
      name: 'Mes News',
      href: 'https://ana.fibladi.com/fr/news',
    },
    {
      id: 4,
      name: 'Mes abonnements',
      href: 'https://ana.fibladi.com/fr/managesub/type/News',
    },
    {
      id: 5,
      name: 'Mes alertes',
      href: 'https://ana.fibladi.com/fr/managesearch/type/News',
    },
    {
      id: 0,
      name: '',
      href: '',
    },
    {
      id: 7,
      name: 'Favoris',
      href: 'https://ana.fibladi.com/fr/favorites',
    },
    {
      id: 8,
      name: 'Parametres',
      href: 'https://ana.fibladi.com/presentation',
    },
  ]

  const navigationMenuAr = [
    {
      id: 1,
      name: 'في بلادي',
      href: 'https://ana.fibladi.com/ar',
    },
    {
      id: 2,
      name: 'الرئيسية الأخبار',
      href: '/news',
    },
    {
      id: 3,
      name: 'أخباري',
      href: 'https://ana.fibladi.com/ar/news',
    },
    {
      id: 4,
      name: 'اشتراكاتي',
      href: 'https://ana.fibladi.com/ar/managesub/type/News',
    },
    {
      id: 5,
      name: 'تنبيهاتي',
      href: 'https://ana.fibladi.com/ar/managesearch/type/News',
    },
    {
      id: 0,
      name: '',
      href: '',
    },
    {
      id: 7,
      name: 'مفضلاتي',
      href: 'https://ana.fibladi.com/ar/favorites',
    },
    {
      id: 8,
      name: 'الإعدادات',
      href: 'https://ana.fibladi.com/ar/presentation',
    },
  ]

  const isFR = useIsFr()

  const { userName, userImageUrl } = getUserInfo()

  return (
    <Aside
      isFr={isFR}
      openFrom={isFR ? 'left' : 'right'}
      type="product-quick-view"
      heading={userSpace(isFR, userName, userImageUrl)}
      // logoOnHeading
      contentMaxWidthClassName="max-w-md"
    >
      <div className="flex h-full flex-col" dir={isFR ? 'ltr' : 'rtl'}>
        <div className="hidden-scrollbar flex-1 overflow-x-hidden overflow-y-auto py-6">
          <SidebarNavigation data={isFR ? navigationMenu : navigationMenuAr} />
          <div className="flex items-center justify-between gap-x-2.5 px-2">
            <SwitchDarkMode />
            <LangSwitch />
          </div>
        </div>
      </div>
    </Aside>
  )
}

const userSpace = (isFr = false, userName: string, userImageUrl: string) => {
  return (
    <div className="relative flex items-center gap-x-3">
      <Avatar
        alt="avatar"
        src={userImageUrl}
        // width={90}
        // height={48}
        className="size-20 rounded-full object-cover"
      />
      <div className="grow space-y-0">
        <p className="text-base font-semibold pb-1">
          {isFr ? 'bienvenue' : 'مرحباً'}
        </p>

        <h4 className="text-xl font-bold">
          {userName}
          <a
            href={`https://anabeta.fibladi.com/presentation`}
            className="absolute inset-0"
          />
        </h4>

        {/*<LangSwitch />*/}
      </div>
    </div>
  )
}

export default LeftSidebarNavigation
