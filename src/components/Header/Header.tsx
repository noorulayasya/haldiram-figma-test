import {
  headerAnnouncementBar,
  headerAnnouncementBarMessages,
} from "@/services/headerAnnouncementBar.service";
import { fetchHeaderMenu } from "@/services/header.service";
import { mergeHeaderAPIResponse } from "@/utils/mergeHeaderData";
import { mapAnnouncementsByPlacement } from "@/utils/mapAnnouncementsData";
import HeaderClientContainer from "./HeaderClientContainer";
import { fetchSiteCopy } from "@/services/siteCopy.service";

export default async function Header({ socialIcons }: { socialIcons: any }) {
  const [contactRes, messageRes, menuData, siteCopy] = await Promise.all([
    headerAnnouncementBar(),
    headerAnnouncementBarMessages(),
    fetchHeaderMenu(),
    fetchSiteCopy(),
  ]);

  const headerData = mergeHeaderAPIResponse({
    contactResponse: contactRes || { metaobjects: { nodes: [] } },
    announcementResponse: messageRes || { metaobjects: { nodes: [] } },
  });

  const announcements = mapAnnouncementsByPlacement(messageRes, "header");

  const finalHeaderData = {
    ...headerData,
    announcements: announcements?.announcements || [],
  };

  const menuWithContact = {
    ...menuData,
    contact: finalHeaderData?.contact || [],
  };

  return (
    <HeaderClientContainer
      headerData={finalHeaderData}
      menuData={menuWithContact}
      socialIcons={socialIcons}
      siteCopy={siteCopy}
    />
  );
}
