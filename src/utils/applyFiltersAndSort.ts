import { plp } from "@/services/plpfilter.service";
import { FilterState } from "@/types/types";
import { commonProductsMapper } from "@/utils/commonProductsMapper";

function getGidFromFilter(filter: any, label: string): string | null {
  const found = filter?.values?.find((v: any) => v.label === label);
  if (!found) return null;
  try {
    return JSON.parse(found.input).productMetafield.value;
  } catch {
    return null;
  }
}

function buildFilters(value: FilterState, filterOptions: any[]) {
  const occasionFilter = filterOptions.find((f) => f.label === "Occasion");
  const specialityFilter = filterOptions.find(
    (f) => f.label === "Select Speciality"
  );
  const filters: any[] = [];

  if (
    value.price?.length === 2 &&
    !(value.price[0] === 0 && value.price[1] === 0)
  ) {
    filters.push({ price: { min: value.price[0], max: value.price[1] } });
  }

  if (value.occasions?.length && occasionFilter) {
    value.occasions.forEach((label) => {
      const gid = getGidFromFilter(occasionFilter, label);
      if (gid)
        filters.push({
          productMetafield: {
            namespace: "custom",
            key: "select_occasion",
            value: gid,
          },
        });
    });
  }

  if (value.speciality?.length && specialityFilter) {
    value.speciality.forEach((label) => {
      const gid = getGidFromFilter(specialityFilter, label);
      if (gid)
        filters.push({
          productMetafield: {
            namespace: "custom",
            key: "select_speciality",
            value: gid,
          },
        });
    });
  }

  return filters;
}

function getSortParams(sortValue: string): {
  sortKey: string;
  reverse: boolean;
} {
  switch (sortValue) {
    case "PRICE_ASC":
      return { sortKey: "PRICE", reverse: false };
    case "PRICE_DESC":
      return { sortKey: "PRICE", reverse: true };
    case "BEST_SELLING":
      return { sortKey: "BEST_SELLING", reverse: false };
    case "CREATED_DESC":
      return { sortKey: "CREATED", reverse: true };
    default:
      return { sortKey: "COLLECTION_DEFAULT", reverse: false };
  }
}

export async function applyFiltersAndSort({
  collectionHandle,
  filterState,
  sortValue,
  filterOptions,
}: {
  collectionHandle: string;
  filterState: FilterState;
  sortValue: string;
  filterOptions: any[];
}) {
  const filters = buildFilters(filterState, filterOptions);
  const { sortKey, reverse } = getSortParams(sortValue);

  const data = await plp({
    handle: collectionHandle,
    filters: filters.length ? filters : undefined,
    sortKey,
    reverse,
  });

  return commonProductsMapper(data?.collection?.products?.nodes);
}
