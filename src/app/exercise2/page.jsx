"use client";
// increase and decrease
import { useState } from "react";

export default function Home() {
  const [number, setNumber] = useState(0);
  const increase = () => {
    setNumber(number + 1);
  };
  const decrease = () => {
    setNumber(number - 1);
  };
  return (
    <div className="flex flex-col items-center mt-[500px] gap-2">
      <div className="input w-[80px] h-[50px] text-center text-3xl">
        {number}
      </div>
      <div className="btnContainer flex gap-5">
        <button
          onClick={decrease}
          className="name bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800"
        >
          -
        </button>
        <button
          onClick={increase}
          className="name bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800"
        >
          +
        </button>
      </div>
    </div>
  );
}
