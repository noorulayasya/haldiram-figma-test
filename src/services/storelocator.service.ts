import client from "@/query/client";
import { STORE_LOCATOR_CITIES, STORE_LOCATOR_STORES } from "@/query/query";

export const getCities = async () => {
  try {
    const res = await client.query({
      query: STORE_LOCATOR_CITIES,
      fetchPolicy: "no-cache",
    });

    return res.data.metaobjects.nodes;
  } catch (error) {
    console.error("ERROR FETCHING CITIES", error);
  }
};

export const getStores = async () => {
  try {
    const res = await client.query({
      query: STORE_LOCATOR_STORES,
      fetchPolicy: "no-cache",
    });

    return res.data.metaobjects.nodes;
  } catch (error) {
    console.error("ERROR FETCHING STORES", error);
  }
};
