"use client";

import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import logOutAtom from "@/store/logoutAtoms";
import MobileHeader from "./MobileHeader/MobileHeader";
import DesktopHeader from "./DesktopHeader/DesktopHeader";
import InfiniteScroller from "../AnnouncementBar/AnnouncementBar";

export default function HeaderClientContainer({
  headerData,
  menuData,
  socialIcons,
  siteCopy,
}: any) {
  const [mounted, setMounted] = useState(false);
  const [userLogIn, setUserLogIn] = useAtom<any>(logOutAtom);

  useEffect(() => {
    setMounted(true);

    const customer = localStorage.getItem("customer");
    const register = localStorage.getItem("register");

    if (customer) {
      setUserLogIn(JSON.parse(customer));
    } else if (register) {
      setUserLogIn(JSON.parse(register));
    }
  }, [setUserLogIn]);

  return (
    <header className="sticky top-0 z-50">
      {headerData && (
        <div className="bg-bgPrimary">
          <div className="max-width-container">
            <InfiniteScroller
              announcementsData={headerData}
              animateConditionally={true}
            />
          </div>
        </div>
      )}

      {/* Mobile view */}
      <div className="block lg:hidden">
        <MobileHeader
          data={menuData}
          isMounted={mounted}
          loginUser={userLogIn}
          socialData={socialIcons}
          siteCopy={siteCopy}
        />
      </div>

      {/* Desktop view */}
      <div className="hidden lg:block">
        <DesktopHeader
          loginUser={userLogIn}
          data={menuData}
          isMounted={mounted}
          siteCopy={siteCopy}
        />
      </div>
    </header>
  );
}
