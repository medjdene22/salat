import { type CustomLink } from "@/types";
import Logo from "@/shared/Logo";
import SocialsList1 from "@/shared/SocialsList1";
import React from "react";
import { useIsFr } from "@/hooks/use-is-fr";
import { Link } from "@/shared/link";
import { cn } from "@/lib/utils";

export interface WidgetFooterMenu {
  id: string;
  title: string;
  menus: CustomLink[];
}

const widgetMenus: WidgetFooterMenu[] = [
  {
    id: "2",
    title: "News",
    menus: [
      { href: "https://fibladi.com/news/fr", label: "Accueil News" },
      { href: "https://ana.fibladi.com/fr/news", label: "Mes News" },
      {
        href: "https://ana.fibladi.com/fr/managesub/type/News",
        label: "Mes abonnements",
      },
      {
        href: "https://ana.fibladi.com/fr/managesearch/type/News",
        label: "Mes alertes",
      },
      {
        href: "https://fibladi.com/news/fr/dernieres-actualites/",
        label: "Dernières News",
      },
    ],
  },
  {
    id: "3",
    title: "Shop",
    menus: [
      { href: "https://fibladi.com/fr", label: "Accueil Shop" },
      { href: "https://ana.fibladi.com/fr/shopping", label: "Mes recherches" },
      {
        href: "https://ana.fibladi.com/fr/managesearch/type/Shopping",
        label: "Mes alertes",
      },
      {
        href: "https://ana.fibladi.com/fr/mes_annonces",
        label: "Mes annonces",
      },
      {
        href: "https://ana.fibladi.com/fr/ads/create",
        label: "Publier une annonce",
      },
    ],
  },
  {
    id: "4",
    title: "Emploi",
    menus: [
      { href: "https://job.fibladi.com/fr", label: "Accueil Emploi" },
      { href: "https://ana.fibladi.com/fr/Job", label: "Mes recherches" },
      {
        href: "https://ana.fibladi.com/fr/managesearch/type/Job",
        label: "Mes alertes",
      },
      { href: "https://ana.fibladi.com/fr/job/cv", label: "Mes CVs" },
      {
        href: "https://job.fibladi.com/fr/recruiterspace",
        label: "Espace recruteur",
      },
    ],
  },
];

const widgetMenusAr: WidgetFooterMenu[] = [
  {
    id: "2",
    title: "الأخبار",
    menus: [
      { href: "https://fibladi.com/news/fr", label: "رئيسية الأخبار" },
      { href: "https://ana.fibladi.com/fr/news", label: "أخباري" },
      {
        href: "https://ana.fibladi.com/fr/managesub/type/News",
        label: "اشتراكاتي",
      },
      {
        href: "https://ana.fibladi.com/fr/managesearch/type/News",
        label: "تنبيهاتي",
      },
      {
        href: "https://fibladi.com/news/fr/dernieres-actualites/",
        label: "آخر الأخبار",
      },
    ],
  },
  {
    id: "3",
    title: "التسوق",
    menus: [
      { href: "https://fibladi.com/fr", label: "رئيسية التسوق" },
      { href: "https://ana.fibladi.com/fr/shopping", label: "أبحاثي" },
      {
        href: "https://ana.fibladi.com/fr/managesearch/type/Shopping",
        label: "تنبيهاتي",
      },
      {
        href: "https://ana.fibladi.com/fr/mes_annonces",
        label: "إعلاناتي",
      },
      {
        href: "https://ana.fibladi.com/fr/ads/create",
        label: "انشر إعلان",
      },
    ],
  },
  {
    id: "4",
    title: "الوظائف",
    menus: [
      { href: "https://job.fibladi.com/fr", label: "رئيسية  التوظيف" },
      { href: "https://ana.fibladi.com/fr/Job", label: "أبحاثي" },
      {
        href: "https://ana.fibladi.com/fr/managesearch/type/Job",
        label: "تنبيهاتي",
      },
      { href: "https://ana.fibladi.com/fr/job/cv", label: "سيرتي الذاتية" },
      {
        href: "https://job.fibladi.com/fr/recruiterspace",
        label: "فضاء التوظيف",
      },
    ],
  },
];

const logoMunuAr = [
  { href: "https://fibladi.com/news/about-us", label: "حول الموقع" },
  { href: "https://fibladi.com/news/advertising", label: "إعلانات" },
  { href: "https://fibladi.com/news/contact", label: "اتصل بنا" },
  { href: "https://fibladi.com/news/privacy", label: "سياسة الخصوصية" },
  { href: "https://fibladi.com/news/terms", label: "شروط الاستخدام" },
];

const logoMunu = [
  { href: "https://fibladi.com/news/fr/about-us", label: "A propos" },
  { href: "https://fibladi.com/news/fr/advertising", label: "Publicité" },
  { href: "https://fibladi.com/news/fr/contact", label: "Contacts" },
  {
    href: "https://fibladi.com/news/fr/privacy",
    label: "Politique de confidentialité",
  },
  {
    href: "https://fibladi.com/news/fr/terms",
    label: "Conditions d'utilisation",
  },
];

const Footer: React.FC = () => {
  const renderWidgetMenuItem = (menu: WidgetFooterMenu, index: number) => {
    return (
      <div key={index} className="text-sm">
        <h2 className="font-semibold text-neutral-700 dark:text-neutral-200">
          {menu.title}
        </h2>
        <ul className="mt-5 space-y-4">
          {menu.menus.map((item, index) => (
            <li key={index}>
              <a
                key={index}
                className="text-neutral-600 hover:text-black dark:text-neutral-300 dark:hover:text-white"
                href={item.href}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const isFr = useIsFr();

  return (
    <>
      {/* footer */}
      <div
        dir={isFr ? "ltr" : "rtl"}
        className={cn(
          "nc-Footer relative bg-neutral-100 dark:bg-neutral-800 border-t border-neutral-200 py-16 lg:py-28 dark:border-neutral-700",
          isFr ? "font-family-be-vietnam-pro" : "font-family-Kufi",
        )}
      >
        <div className="container grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-10">
          <div className="col-span-2 grid grid-cols-4 gap-2 md:-mt-4 md:col-span-4 lg:flex lg:flex-col lg:md:col-span-1">
            <div className="col-span-2 md:col-span-1">
              <Logo size="size-10" label={isFr ? "fibladi" : "fibladi"} />
            </div>
            <div className="col-span-2 flex items-center md:col-span-3 text-sm">
              <ul className=" space-y-4">
                {(isFr ? logoMunu : logoMunuAr).map((item, index) => (
                  <li key={index}>
                    <Link
                      key={index}
                      className="text-neutral-600 hover:text-black dark:text-neutral-300 dark:hover:text-white"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {(isFr ? widgetMenus : widgetMenusAr).map(renderWidgetMenuItem)}

          <div className="text-sm space-y-5">
            <h2 className="font-semibold text-neutral-700 dark:text-neutral-200">
              {isFr ? "RS network" : "شبكات التواصل"}
            </h2>
            <SocialsList1 />
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
