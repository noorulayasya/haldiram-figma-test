"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import CurrentLocation from "@/components/CurrentLocation/CurrentLocation";
import CitySelect from "@/components/SelectCityDropDown/SelectCityDropDown";
import StoreCard from "@/components/StoreCard/StoreCard";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Heading from "@/components/Heading/Heading";
import { googleMapApiKey } from "@/services/googlemapkey.service";
import { getCities, getStores } from "@/services/storelocator.service";
import { getStoreLocatorContent } from "@/services/storelocatorcontent.service";
import { mapFields } from "@/utils/metaobject";
import { getCopy } from "@/utils/common.utils";
import type { SiteDictionary } from "@/types/types";

interface Props {
  siteCopy: SiteDictionary;
}

export default function LocationPage({ siteCopy }: Props) {
  const [selectedCity, setSelectedCity] = useState("");
  const [mapKey, setMapKey] = useState("");

  const [cities, setCities] = useState<any[]>([]);
  const [selectedStore, setSelectedStore] = useState<any | null>(null);
  const [stores, setStores] = useState<any[]>([]);
  const [content, setContent] = useState<any>(null);

  const siteCopyData = useMemo(() => {
    const rawRadius = getCopy(siteCopy, "custom.store_radius", "10");
    const parsedRadius = parseFloat(rawRadius);

    return {
      successMessage: getCopy(
        siteCopy,
        "custom.store_locator_success_message",
        "Showing stores within 10 km of your current location"
      ),
      errorMessage: getCopy(
        siteCopy,
        "custom.store_locator_error_message",
        "No stores found within 10 km"
      ),
      storeRadius: isNaN(parsedRadius) ? 10 : parsedRadius,
    };
  }, [siteCopy]);

  const markersRef = useRef<any[]>([]);
  const mapRef = useRef<any>(null);
  const infoWindowRef = useRef<any>(null);

  const [nearbyStores, setNearbyStores] = useState<any[]>([]);
  const [isUsingLocation, setIsUsingLocation] = useState(false);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locationName, setLocationName] = useState("");

  const getDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    let hasResolved = false;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        if (hasResolved) return;

        hasResolved = true;
        navigator.geolocation.clearWatch(watchId);

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        let nearestStore = null;
        let minDistance = Infinity;

        stores.forEach((store) => {
          const dist = getDistance(lat, lng, store.latitude, store.longitude);

          if (dist < minDistance) {
            minDistance = dist;
            nearestStore = store;
          }
        });

        if (nearestStore) {
          setLocationName(`${nearestStore.city}, ${nearestStore.state}`);
        }

        setUserLocation({ lat, lng });
        setIsUsingLocation(true);

        const radius = siteCopyData?.storeRadius;

        const nearby = stores
          .map((store) => ({
            ...store,
            distance: getDistance(lat, lng, store.latitude, store.longitude),
          }))
          .filter((store) => store.distance <= radius)
          .sort((a, b) => a.distance - b.distance);

        setNearbyStores(nearby);

        if (nearby.length > 0) {
          setSelectedStore(nearby[0]);

          if (mapRef.current) {
            mapRef.current.panTo({ lat, lng });
            mapRef.current.setZoom(14);
          }
        }
      },
      (error) => {
        if (hasResolved) return;

        navigator.geolocation.clearWatch(watchId);

        if (error.code === 1) {
          alert("Location access is blocked. Please enable it.");
        } else if (error.code === 2) {
          alert("Location unavailable.");
        } else if (error.code === 3) {
          alert("Location request timed out.");
        } else {
          alert("Unable to fetch location.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      const key = await googleMapApiKey();
      setMapKey(key);

      const [citiesData, storesData, locatorContent] = await Promise.all([
        getCities(),
        getStores(),
        getStoreLocatorContent(),
      ]);

      setContent(locatorContent);

      const formattedStores = storesData.map((store: any) => {
        const obj: any = {};

        store.fields.forEach((field: any) => {
          if (field.key === "image") {
            obj.image = field.reference?.image?.url || "";
          } else if (field.key === "city") {
            const cityFields = field.reference?.fields || [];
            const cityObj: any = {};

            cityFields.forEach((f: any) => {
              cityObj[f.key] = f.value;
            });

            obj.city = cityObj;
          } else {
            obj[field.key] = field.value;
          }
        });

        return {
          id: store.id,
          name: obj.store_name,
          address: obj.address,
          latitude: parseFloat(obj.latitude),
          longitude: parseFloat(obj.longitude),
          phone: obj.phone,
          image: obj.image,
          city: obj.city?.name,
          state: obj.city?.state,
        };
      });

      const cityStoreCount: any = {};

      formattedStores.forEach((store: any) => {
        const city = store.city;
        cityStoreCount[city] = (cityStoreCount[city] || 0) + 1;
      });

      const formattedCities = citiesData.map((city: any) => {
        const fields = mapFields(city.fields);

        return {
          name: fields.name,
          state: fields.state,
          storeCount: cityStoreCount[fields.name] || 0,
        };
      });

      setCities(formattedCities);
      setStores(formattedStores);
    };

    fetchData();
  }, [mapKey]);

  const filteredStores =
    selectedCity === ""
      ? stores
      : stores.filter(
          (store) => `${store.city}, ${store.state}` === selectedCity
        );

  const displayStores = isUsingLocation ? nearbyStores : filteredStores;

  useEffect(() => {
    if (!mapKey || displayStores.length === 0) return;

    const loadMap = () => {
      const map = new google.maps.Map(
        document.getElementById("map") as HTMLElement,
        {
          center: {
            lat: displayStores[0].latitude,
            lng: displayStores[0].longitude,
          },
          zoom: 13,
          disableDefaultUI: true,
          zoomControl: true,
        }
      );

      mapRef.current = map;
      infoWindowRef.current = new google.maps.InfoWindow();
      markersRef.current = [];

      const bounds = new google.maps.LatLngBounds();

      displayStores.forEach((store) => {
        const marker = new google.maps.Marker({
          position: { lat: store.latitude, lng: store.longitude },
          map: map,
          icon: {
            url: "/images/store-locator-pin.webp",
            scaledSize: new google.maps.Size(36, 36),
          },
        });

        marker.storeId = store.id;
        markersRef.current.push(marker);

        bounds.extend(marker.getPosition()!);

        const contentHtml = `
          <div class="map-card">
            <img src="${store.image}" />
            <div class="card-content">
              <h3>${store.name}</h3>
              ${
                store.address && store.address?.trim() !== ""
                  ? `
                <p class="map-card-address">
                  <span class="map-card-address-image"><img src="/Assets/location-fill.svg" class="icon" /></span>
                  <span class="map-card-address-content">${store.address}</span>
                </p>
              `
                  : ""
              }
              ${
                store.phone && store.phone?.trim() !== ""
                  ? `
                  <p class="map-card-contact">
                  <span class="map-card-contact-image"><img src="/Assets/call-fill-sharp.svg" class="icon" /></span>
                  <span class="map-card-contact-content">${store.phone}</span>
                </p>
              `
                  : ""
              }
              <a target="_blank"
                href="https://www.google.com/maps/dir/?api=1&destination=${store.latitude},${store.longitude}">
               <span class="direction-url">Get Direction</span>
              </a>
            </div>
          </div>
        `;

        marker.addListener("click", () => {
          infoWindowRef.current.setContent(contentHtml);
          infoWindowRef.current.open(map, marker);
        });
      });

      map.fitBounds(bounds);
    };

    if (!(window as any).google) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${mapKey}&callback=initMap`;
      script.async = true;

      (window as any).initMap = loadMap;

      document.body.appendChild(script);
    } else {
      loadMap();
    }
  }, [mapKey, displayStores]);

  useEffect(() => {
    if (!selectedStore || !mapRef.current || !infoWindowRef.current) return;

    const marker = markersRef.current.find(
      (m) => m.storeId === selectedStore.id
    );

    if (!marker) return;

    const contentHtml = `
    <div class="map-card">
      <img src="${selectedStore.image || "/images/store-placeholder.png"}" />
      <div class="card-content">
        <h3>${selectedStore.name}</h3>

        ${
          selectedStore.address?.trim()
            ? `
          <p class="map-card-address">
            <span class="map-card-address-image">
              <img src="/Assets/location-fill.svg" />
            </span>
            <span class="map-card-address-content">
              ${selectedStore.address}
            </span>
          </p>
        `
            : ""
        }

        ${
          selectedStore.phone?.trim()
            ? `
          <p class="map-card-contact">
            <span class="map-card-contact-image">
              <img src="/Assets/call-fill-sharp.svg" />
            </span>
            <span class="map-card-contact-content">
              ${selectedStore.phone}
            </span>
          </p>
        `
            : ""
        }

        <a target="_blank"
          href="https://www.google.com/maps/dir/?api=1&destination=${selectedStore.latitude},${selectedStore.longitude}">
          <span class="direction-url">Get Direction</span>
        </a>
      </div>
    </div>
  `;

    infoWindowRef.current.setContent(contentHtml);
    infoWindowRef.current.open(mapRef.current, marker);

    mapRef.current.panTo(marker.getPosition());
  }, [selectedStore]);

  return (
    <div className="max-width-container flex h-screen max-w-full flex-col overflow-hidden px-0! text-xs md:flex-row">
      <aside className="custom-scrollbar-section h-[calc(100vh-50px)] w-full overflow-y-auto border-gray-200 bg-white px-4 pt-6 md:w-193.75 md:border-r md:pt-16 md:pl-10 lg:w-[40%] xl:pl-0">
        <div className="lg:hidden">
          <Breadcrumb classPadding="px-0!" />
        </div>

        <Heading
          className="text-default text-[26px]! leading-[112%]! tracking-[0%]! max-md:mt-6 md:text-[32px]! md:leading-[112%]! md:tracking-[1.61%]!"
          level={2}
        >
          {content?.heading?.value || "Locate Stores"}
        </Heading>

        {content?.subheading?.value && (
          <p className="mt-3 hidden text-[14px] leading-[132%] font-extralight text-[#330806] md:block md:text-[16px] md:font-medium md:tracking-[8%]">
            {content?.subheading?.value}
          </p>
        )}

        <CitySelect
          selectedCity={selectedCity}
          cities={cities}
          onChange={(value) => {
            setSelectedCity(value);
            setIsUsingLocation(false);
            setNearbyStores([]);
            setUserLocation(null);
          }}
          defaultText={content?.defaultText?.value}
          selectCityLabel={content?.selectCityLabel?.value}
        />

        <CurrentLocation
          totalLocations={displayStores.length}
          onUseCurrentLocation={handleUseCurrentLocation}
          text={content?.useCurrentLocation?.value}
          locationsFoundText={content?.locationsFound?.value}
          locationIconAlt={content?.locationIcon?.reference?.image}
        />

        {isUsingLocation && siteCopyData?.successMessage && (
          <p className="mt-2 text-sm text-green-700">
            {siteCopyData?.successMessage}
          </p>
        )}

        {isUsingLocation &&
          nearbyStores.length === 0 &&
          siteCopyData?.errorMessage && (
            <p className="mt-2 text-sm text-red-500">
              {siteCopyData?.errorMessage}
            </p>
          )}

        <div className="mt-4 min-h-[250px] pb-10">
          {displayStores.length === 0 ? (
            <div className="flex h-[250px] flex-col items-center justify-center text-gray-400">
              <span className="text-xl">📍</span>
              <p className="mt-2 text-lg">
                {isUsingLocation
                  ? "No stores found near your location"
                  : selectedCity
                    ? "No stores available in this city"
                    : "No locations found"}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {displayStores.map((store) => (
                <div
                  key={store.id}
                  onClick={() => setSelectedStore(store)}
                  className="cursor-pointer"
                >
                  <StoreCard
                    store={store}
                    isActive={selectedStore?.id === store.id}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      <main className="relative hidden w-full flex-1 bg-[#e5e3df] lg:block lg:w-[60%]">
        <div id="map" className="h-full"></div>
      </main>
    </div>
  );
}
