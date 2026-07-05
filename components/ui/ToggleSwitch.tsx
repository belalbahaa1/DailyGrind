"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  const [inner, setInner] = useState(checked);

  const toggle = () => {
    const newVal = !inner;
    setInner(newVal);
    onChange(newVal);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={inner}
      onClick={toggle}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
        inner ? "bg-indigo-600" : "bg-gray-300"
      )}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 transform rounded-full bg-white shadow transition",
          inner ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );
}
