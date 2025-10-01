// import ButtonPrimary from '@/shared/ButtonPrimary'
// import { Divider } from '@/shared/divider'

import {
  Disclosure,
  DisclosureButton,
  // DisclosurePanel,
  useClose,
} from "@headlessui/react";
import { Link } from "@tanstack/react-router";
// import { ChevronDownIcon } from '@heroicons/react/24/solid'
// import { Search01Icon } from '@hugeicons/core-free-icons'
// import { HugeiconsIcon } from '@hugeicons/react'
// import clsx from 'clsx'
// import { redirect } from 'next/navigation'
import React from "react";

interface Props {
  title?: string;
  data: {
    id: number;
    name: string;
    href: string;
  }[];
}

const SidebarNavigation: React.FC<Props> = ({ data, title }) => {
  const handleClose = useClose();

  // const _renderMenuChild = (
  //   item: TNavigationItem,
  //   itemClass = 'ps-3 text-neutral-900 dark:text-neutral-200 font-medium',
  // ) => {
  //   return (
  //     <ul className="nav-mobile-sub-menu ps-6 pb-1 text-base">
  //       {item.children?.map((childMenu, index) => (
  //         <Disclosure key={index} as="li">
  //           <Link
  //             href={childMenu.href || '#'}
  //             onClick={handleClose}
  //             className={`mt-0.5 flex rounded-lg pe-4 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 ${itemClass}`}
  //           >
  //             <span
  //               className={`py-2.5 ${!childMenu.children ? 'block w-full' : ''}`}
  //             >
  //               {childMenu.name}
  //             </span>
  //             {childMenu.children && (
  //               <span
  //                 className="flex grow items-center"
  //                 onClick={(e) => e.preventDefault()}
  //               >
  //                 <DisclosureButton as="span" className="flex grow justify-end">
  //                   <ChevronDownIcon
  //                     className="ms-2 h-4 w-4 text-neutral-500"
  //                     aria-hidden="true"
  //                   />
  //                 </DisclosureButton>
  //               </span>
  //             )}
  //           </Link>
  //           {childMenu.children && (
  //             <DisclosurePanel>
  //               {_renderMenuChild(
  //                 childMenu,
  //                 'ps-3 text-neutral-600 dark:text-neutral-400',
  //               )}
  //             </DisclosurePanel>
  //           )}
  //         </Disclosure>
  //       ))}
  //     </ul>
  //   )
  // }

  const _renderItem = (menu: Props["data"][0], index: number) => {
    if (menu.id == 0) {
      return <div key={index} className="py-2"></div>;
    }

    return (
      <Disclosure
        key={index}
        as="li"
        className="text-neutral-900 dark:text-white"
      >
        <Link
          to={menu.href}
          onClick={handleClose}
          className="flex w-full cursor-pointer rounded-lg px-3 py-2.5 text-start text-sm font-medium tracking-wide uppercase hover:bg-neutral-100 dark:hover:bg-neutral-700"
        >
          <DisclosureButton
            as="div"
            className="w-full text-start font-semibold"
          >
            {menu.name}
          </DisclosureButton>
        </Link>
      </Disclosure>
    );
  };

  return (
    <div>
      {/*<Divider className=" " />*/}

      <span className=" w-full text-start text-sm md:text-base lg:text-lg   font-semibold  text-neutral-400 dark:text-neutral-400">
        {title}
      </span>

      <ul className="flex flex-col gap-y-1 px-2 ">{data.map(_renderItem)}</ul>
      {/*<Divider className="my-4" />*/}
    </div>
  );
};

export default SidebarNavigation;
