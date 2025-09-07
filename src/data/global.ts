export const getApps2 = async () => {
  const res = await fetch("https://fibladi.com/app/menu_inline_svg.php", {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    // cache: 'force-cache', // or "default" / "no-cache" / "reload"
  });
  const appsApi: Record<string, FibladiSection> = await res.json();

  const apps: SectionWithKey[] = Object.entries(appsApi).map(
    ([key, value]) => ({
      key,
      ...value,
    }),
  );

  // console.log(apps)
  return apps;
};

type FibladiSection = {
  order: number;
  img: string;
  links: {
    ar: string;
    fr: string;
  };
  text: {
    ar: string;
    fr: string;
  };
  color: string;
  size: {
    width: string;
    height: string;
  };
};

export type SectionWithKey = FibladiSection & { key: string };
