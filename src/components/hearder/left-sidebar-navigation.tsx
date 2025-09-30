import SidebarNavigation from "./sidebarNavigation";
import Aside from "../aside";
import { useIsFr } from "@/hooks/use-is-fr";
import LangSwitch from "./lang-switch";
import SwitchDarkMode from "@/shared/SwitchDarkMode";
import Avatar from "@/shared/Avatar";
import { getUserInfo } from "@/config";

const LeftSidebarNavigation = () => {
  const navigationMenu = [
    {
      id: 1,
      name: "Fibiladi",
      href: "https://ana.fibladi.com/fr",
    },
    {
      id: 2,
      name: "Salat",
      href: "/",
    },

    {
      id: 0,
      name: "",
      href: "",
    },
    {
      id: 7,
      name: "Favoris",
      href: "https://ana.fibladi.com/fr/favorites",
    },
    {
      id: 8,
      name: "Parametres",
      href: "https://ana.fibladi.com/presentation",
    },
  ];

  const navigationMenuAr = [
    {
      id: 1,
      name: "في بلادي",
      href: "https://ana.fibladi.com/ar",
    },
    {
      id: 2,
      name: "صلاة",
      href: "/",
    },

    {
      id: 0,
      name: "",
      href: "",
    },
    {
      id: 7,
      name: "مفضلاتي",
      href: "https://ana.fibladi.com/ar/favorites",
    },
    {
      id: 8,
      name: "الإعدادات",
      href: "https://ana.fibladi.com/ar/presentation",
    },
  ];

  const isFR = useIsFr();

  const { userName, userImageUrl, typeAbonne } = getUserInfo();

  return (
    <Aside
      isFr={isFR}
      openFrom={isFR ? "left" : "right"}
      type="product-quick-view"
      heading={userSpace(isFR, userName, userImageUrl, typeAbonne)}
      // logoOnHeading
      contentMaxWidthClassName="max-w-md"
    >
      <div className="flex h-full flex-col" dir={isFR ? "ltr" : "rtl"}>
        <div className="hidden-scrollbar flex-1 overflow-x-hidden overflow-y-auto ">
          <div className="flex items-center justify-end gap-x-1 ">
            <LangSwitch reverse />
            <SwitchDarkMode />
          </div>
          <SidebarNavigation data={isFR ? navigationMenu : navigationMenuAr} />
        </div>
      </div>
    </Aside>
  );
};

const userSpace = (
  isFr = false,
  userName: string,
  userImageUrl: string,
  typeAbonne: string | undefined,
) => {
  return (
    <div className="relative flex  gap-x-3 my-1.25">
      <Avatar
        src={userImageUrl}
        // width={90}
        // height={48}
        className="size-20 rounded-full object-cover  bg-black"
      />
      <div className="grow space-y-0">
        <p className="text-base font-semibold">
          {isFr ? "bienvenue" : "مرحباً"}
        </p>

        <h4 className="text-xl font-bold ">
          {userName}
          <a
            href={`https://anabeta.fibladi.com/presentation`}
            className="absolute inset-0"
          />
        </h4>

        <p className="text-base font-bold ">
          {typeAbonne === "Start" ||
          typeAbonne?.startsWith("P") ||
          typeAbonne?.startsWith("Enter")
            ? "Premium"
            : "Gratuit"}
        </p>

        {/*<LangSwitch />*/}
      </div>
    </div>
  );
};

export default LeftSidebarNavigation;
