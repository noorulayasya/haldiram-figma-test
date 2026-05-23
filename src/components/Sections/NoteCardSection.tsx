"use client";

import { useState } from "react";
import SelectDropdown from "../CardDropdown/CardDropdown";
import { DropdownOption } from "@/types/types";
import { useAtom } from "jotai";
import { selectedCardAtom, messageAtom } from "@/store/noteCardAndMessage";

interface Props {
  dropdownValue: DropdownOption[];
  addNoteHeading?: string;
  selectCardHeading?: string;
}

export default function NoteCardSection({
  dropdownValue,
  addNoteHeading,
  selectCardHeading,
}: Props) {
  const [selectedCard, setSelectedCard] = useAtom(selectedCardAtom);
  const [message, setMessage] = useAtom(messageAtom);

  return (
    <div className="flex flex-col gap-2 border-b border-gray-200 pb-4 md:mt-1.5 md:pb-5">
      <p className="text-[12px] leading-[100%] font-medium tracking-[6.4%] text-[#1E1E1E] md:text-[20px] md:font-[500]">
        {addNoteHeading}
      </p>

      <SelectDropdown
        options={dropdownValue}
        value={selectedCard}
        onChange={setSelectedCard}
        placeholder={selectCardHeading}
      />

      {selectedCard && (
        <div className="mt-4 space-y-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={100}
            placeholder="Add Your Message Here."
            className="w-full rounded-md border px-4 py-3 text-sm"
            rows={4}
          />

          <div className="flex justify-between text-xs text-gray-400">
            <span>100 Characters Limit</span>

            <button
              onClick={() => {
                setSelectedCard(null);
                setMessage("");
              }}
              className="cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
