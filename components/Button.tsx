"use client";

import { useState } from "react";
import clsx from "clsx";
import { Plus, Pencil, Trash } from "lucide-react";
import { CustomButtonProps } from "@/app/utils/Types";

export default function CustomButton({
  label,
  onClick,
  variant = "create",
  disabled = false,
}: CustomButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (loading || disabled) return;

    try {
      setLoading(true);
      await onClick();
    } finally {
      setLoading(false);
    }
  }

  // Select icon based on variant
  const Icon =
    variant === "create" ? Plus : variant === "edit" ? Pencil : Trash;

  return (
    <button
      onClick={handleClick}
      disabled={loading || disabled}
      className={clsx(
        "flex items-center gap-2 px-2 py-1 rounded-md text-sm sm:text-sm md:text-lg lg:text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",

        // Variants
        variant === "create" &&
          "w-full bg-green-500 text-white p-2 rounded-md hover:bg-green-700 flex justify-center items-center",
        variant === "edit" && "bg-blue-500 text-white hover:bg-blue-700",
        variant === "delete" && "bg-red-500 text-white hover:bg-red-700"
      )}
    >
      {loading ? (
        "Please wait..."
      ) : (
        <>
          <Icon size={12} />
          {label}
        </>
      )}
    </button>
  );
}
