"use client";

import { InputProps } from "@/types/types";

export default function InputField({
  label,
  type,
  name,
  register,
  error,
  classname,
  placeholder = "",
  handleChange,
  EmailError,
}: InputProps) {
  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    const input = e.currentTarget;

    // Only alphabets for first & last name
    if (name === "firstName" || name === "lastName") {
      input.value = input.value.replace(/[^A-Za-z]/g, "");
    }

    // Only numbers for mobile (10–15)
    if (name === "mobile") {
      let value = input.value.replace(/[^0-9]/g, "").slice(0, 10);
      if (value.length > 0 && /^[0-5]/.test(value)) {
        value = value.replace(/^[0-5]+/, "");
      }

      input.value = value;
    }
  };

  return (
    <div className="">
      {label && (
        <label
          htmlFor={name}
          className={`block text-sm font-medium text-gray-700 ${classname}`}
        >
          {label}
        </label>
      )}

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register}
        onChange={(e) => {
          register.onChange(e);
          handleChange?.(e);
        }}
        onInput={handleInput}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={`${name}-error`}
        className={`mt-3.5 w-full rounded-lg bg-[#F8F8F8] px-4 py-3 text-sm focus:ring-2 focus:outline-none ${
          error
            ? "border-red-500 focus:ring-red-400"
            : "border-gray-300 focus:ring-orange-500"
        }`}
      />

      {(error || EmailError) && (
        <p
          id={`${name}-error`}
          role="alert"
          className="mt-1 text-xs text-red-600"
        >
          {error || EmailError}
        </p>
      )}
    </div>
  );
}
