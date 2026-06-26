"use client";

import React from "react";
import Image from "next/image";
import { useParams } from "next/navigation";

import parisImg from "@/app/assets/paris.jpg";
import tokyoImg from "@/app/assets/tokyo.jpg";
import newYorkImg from "@/app/assets/newyork.jpg";

export default function Page() {
  const { city } = useParams();

  let image;

  if (city === "Paris") image = parisImg;
  if (city === "Tokyo") image = tokyoImg;
  if (city === "Newyork") image = newYorkImg;

  return (
    <div className="min-h-screen flex items-center justify-center px-16 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-16 w-full max-w-7xl">

        {/* Left Side */}
        <div className="md:w-1/2">
          <h1 className="text-6xl font-extrabold text-white leading-tight">
            {city}
          </h1>

          <h2 className="text-3xl text-black-400 mt-2">
            A Beautiful City
          </h2>

          <p className="text-gray-300 mt-6 text-lg leading-8">
            Explore the amazing culture, delicious food, breathtaking
            attractions, and unforgettable experiences that {city} has to
            offer. Start your journey and make memories that last forever.
          </p>

          <button className="mt-8 bg-blue-600 hover:bg-blue-700 transition-all px-8 py-3 rounded-xl font-semibold">
            Explore More
          </button>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center">
          {image && (
            <Image
              src={image}
              width={550}
              height={400}
              alt={city}
              className="rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300"
            />
          )}
        </div>

      </div>
    </div>
  );
}