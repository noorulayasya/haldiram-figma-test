"use client";
import { useEffect, useState } from "react";
import { RangeValue } from "@/types/types";

type Props = {
  min?: number;
  max?: number;
  step?: number;
  value: RangeValue;
  onChange: (v: RangeValue) => void;
  format?: (v: number) => string;
};

export default function RangeSlider({
  min = 0,
  max = 0,
  step = 1,
  value,
  onChange,
}: Props) {
  const [minVal, setMinVal] = useState(value[0]);
  const [maxVal, setMaxVal] = useState(value[1]);

  // Sync with parent
  useEffect(() => {
    setMinVal(value[0]);
    setMaxVal(value[1]);
  }, [value]);

  const safeMin = min;
  const safeMax = max;

  const minPercent = ((minVal - min) / (max - min)) * 100;
  const maxPercent = ((maxVal - min) / (max - min)) * 100;

  return (
    <div className="select-none">
      <div className="range-wrapper touch-pan-x ring-0 outline-0">
        <div className="range-track" />

        <div
          className="range-active"
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        <input
          type="range"
          min={safeMin}
          max={safeMax}
          step={step}
          value={minVal}
          onChange={(e) => {
            const val = Math.min(+e.target.value, maxVal - step);
            setMinVal(val);
            onChange([val, maxVal]);
          }}
          className="range-input range-min focus:shadow-none! focus:ring-0! focus:outline-0!"
          style={{
            zIndex: minVal > max - 100 ? 5 : 3,
          }}
        />

        {/* MAX */}
        <input
          type="range"
          min={safeMin}
          max={safeMax}
          step={step}
          value={maxVal}
          onChange={(e) => {
            const val = Math.max(+e.target.value, minVal + step);
            setMaxVal(val);
            onChange([minVal, val]);
          }}
          className="range-input range-max focus:shadow-none! focus:ring-0! focus:outline-0!"
          style={{
            zIndex: 4,
          }}
        />
      </div>
    </div>
  );
}
