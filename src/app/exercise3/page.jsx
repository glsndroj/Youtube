"use client";
// bg color
import { useState } from "react";

export default function Home() {
  const [color, setColor] = useState("");
  const green = () => {
    setColor("green");
  };

  const red = () => {
    setColor("red");
  };
  return (
    <div className="flex flex-col items-center mt-[500px] gap-2">
      <div className=" border-2 rounded-md w-[200px] h-[55px] flex items-center justify-center" style={{backgroundColor:color }}></div>
      <div className="btnContainer flex gap-5">
        <button
          onClick={green}
          className="name bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800"
        >
          Green
        </button>
        <button onClick={red} className="name bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800">
          Red
        </button>
      </div>
    </div>
  );
}
