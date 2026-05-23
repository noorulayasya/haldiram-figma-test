import { MAPDATA } from "@/data/constants";

interface MapProps {
  selectedOffice?: string;
  className?: String;
}

export default function Map({ selectedOffice, className }: MapProps) {
  const data = MAPDATA.find((m) => m.title === selectedOffice);

  return (
    <div className={`w-full ${className} `}>
      {data && (
        <>
          <iframe
            key={data.id}
            className="h-100 w-full max-w-100 md:h-140.75 md:max-w-204.25 lg:h-140.75 lg:max-w-204.25"
            src={`https://www.google.com/maps?q=${data.latitude},${data.longitude}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </>
      )}
    </div>
  );
}
