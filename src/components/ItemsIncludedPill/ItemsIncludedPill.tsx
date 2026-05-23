import { useRef } from "react";

export function IncludedItemsPills({
  includedItems,
}: {
  includedItems: any[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  const startScroll = () => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;

    const scroll = () => {
      if (!container) return;

      container.scrollLeft += 1;

      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }

      animationRef.current = requestAnimationFrame(scroll);
    };

    if (!animationRef.current) {
      scroll();
    }
  };

  const stopScroll = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

  return (
    <div className="relative mt-2 w-full">
      <div
        ref={scrollRef}
        onMouseEnter={startScroll}
        onMouseLeave={stopScroll}
        className="no-scrollbar w-full overflow-hidden"
      >
        <div className="flex gap-2 whitespace-nowrap">
          {[...includedItems, ...includedItems].map((item: any, index) => (
            <span
              key={index}
              className="rounded-full bg-[#FFEBD3] px-1.5 py-1 text-[10px]/3 font-medium text-black uppercase md:text-xs md:text-[#751E00]"
            >
              {item.title}
            </span>
          ))}
        </div>
      </div>

      {/* <div
        className="pointer-events-none absolute top-0 right-0 h-full"
        style={{
          width: "15%",
          background: "linear-gradient(to left, white, rgba(255,255,255,0))",
        }}
      /> */}
    </div>
  );
}
