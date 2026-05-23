import Image from "next/image";

export default function Loading() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/Assets/Haldiram-loader.gif"
          alt="Loading"
          width={150}
          height={150}
          priority
        />
      </div>
    </div>
  );
}
