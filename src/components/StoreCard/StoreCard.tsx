import { StoreCardProps } from "@/types/types";

export default function StoreCard({
  store,
  isActive,
}: StoreCardProps & { isActive: boolean }) {
  const safeImage =
    store.image && store.image.trim() !== ""
      ? store.image
      : "/images/store-placeholder.png";

  return (
    <div
      className={`map-card mb-4 rounded-xl p-3 shadow-sm ${
        isActive ? "border-2 border-[#AF431D]" : "border border-[#00000026]"
      }`}
      role="region"
      aria-label={`Store details for ${store.name}`}
    >
      {/* Image */}
      <div className="relative h-37 w-37 shrink-0 md:h-38.75 md:w-38.75">
        <img
          src={safeImage}
          alt={`Image of ${store.name}`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="card-content">
        <h3>{store.name}</h3>

        {store.address && (
          <p className="map-card-address">
            <span className="map-card-address-image">
              <img src="/Assets/location-fill.svg" alt="" />
            </span>
            <span className="map-card-address-content">{store.address}</span>
          </p>
        )}

        {store.phone && store.phone?.trim() !== "" && (
          <p className="map-card-contact">
            <span className="map-card-contact-image">
              <img src="/Assets/call-fill-sharp.svg" alt="" />
            </span>
            <span className="map-card-contact-content">
              <a href={`tel:${store.phone}`}>{store.phone}</a>
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
