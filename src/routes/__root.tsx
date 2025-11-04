import { HeadContent, Outlet, createRootRoute } from "@tanstack/react-router";
// import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
// import { TanstackDevtools } from "@tanstack/react-devtools";

import Header from "../components/hearder/Header";
import Aside from "@/components/aside";
import ThemeProvider from "@/components/theme-provider";
import clsx from "clsx";
import { useIsFr } from "@/hooks/use-is-fr";
import Footer from "@/components/footer/footer";
import LeftSidebarNavigation from "@/components/hearder/left-sidebar-navigation";
import AsideSidebarNavigation from "@/components/hearder/right-sidebar-navigation";
import { SharedStateProvider } from "@/hooks/SharedStateContext";
// import Footer from "@/components/footer/footer";
// import LeftSidebarNavigation from "@/components/hearder/left-sidebar-navigation";
// import AsideSidebarNavigation from "@/components/hearder/right-sidebar-navigation";

export const Route = createRootRoute({
  component: () => {
    const isFr = useIsFr();
    return (
      <div
        className={clsx(
          "bg-white text-base text-neutral-900 dark:bg-neutral-900 dark:text-neutral-200 ",
          isFr ? "font-family-be-vietnam-pro" : "font-family-cairo",
        )}
      >
        <HeadContent />
        <SharedStateProvider>
          <ThemeProvider>
            <Aside.Provider>
              <Header bottomBorder />

              <Outlet />
              <Footer />
              <AsideSidebarNavigation />
              <LeftSidebarNavigation />
            </Aside.Provider>
          </ThemeProvider>
        </SharedStateProvider>
      </div>
    );
  },
  head: () => {
    return {
      meta: [
        { title: "في بلادي صلاة" },
        {
          name: "description",
          content:
            "تحقق من أوقات الصلاة الدقيقة لمدينتك يوميًا. تابع مواعيد الفجر والظهر والعصر والمغرب والعشاء بسهولة.",
        },
      ],
    };
  },
});
