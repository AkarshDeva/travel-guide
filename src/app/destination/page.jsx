"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const destination = ["Paris", "Tokyo", "Newyork"];
  const router = useRouter();

  return (
    <div className="flex flex-col justify-center items-center h-screen text-white gap-4">
      <h1 className="text-3xl font-bold">Choose your destination</h1>

      <div className="flex flex-col gap-4">
        {destination.map((d, index) => (
          <div
            key={index}
            onClick={() => router.push(`/destination/${d}`)}
            className="w-50 h-25 bg-white text-black font-bold text-2xl rounded-2xl flex items-center justify-center cursor-pointer"
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}