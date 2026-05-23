import client from "@/query/client";
import {
  HEADER_ANNOUNCEMENT_BAR,
  HEADER_ANNOUNCEMENT_BAR_MESSAGES,
} from "@/query/query";

export const headerAnnouncementBar = async () => {
  try {
    const response = await client.query({
      query: HEADER_ANNOUNCEMENT_BAR,
      fetchPolicy: "cache-first",
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING HEADER ANNOUNCEMENT BAR ::", error);
  }
};

export const headerAnnouncementBarMessages = async () => {
  try {
    const response = await client.query({
      query: HEADER_ANNOUNCEMENT_BAR_MESSAGES,
      fetchPolicy: "cache-first",
    });

    return response.data;
  } catch (error) {
    console.error("ERROR IN GETTING HEADER ANNOUNCEMENT BAR ::", error);
  }
};
