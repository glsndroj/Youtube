"use client";
//Presonal information
import { useState } from "react";

export default function Home() {
  const [info, setInfo] = useState("");
  const name = () => {
    setInfo("Galsandorj");
  };
  const age = () => {
    setInfo("32");
  };
  const gender = () => {
    setInfo("Male");
  };

  return (
    <div className="flex flex-col items-center mt-[500px] gap-10">
      <div className=" border-2 rounded-md w-[200px] h-[55px] flex items-center justify-center ">
        {info}
      </div>
      <div className="btnContainer flex gap-5">
        <button
          onClick={name}
          className="name bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800"
        >
          Name
        </button>
        <button
          onClick={age}
          className="age bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800"
        >
          Age
        </button>
        <button
          onClick={gender}
          className="gender bg-amber-600 px-4 py-2 rounded-md cursor-pointer active:bg-amber-800"
        >
          Gender
        </button>
      </div>
    </div>
  );
}
