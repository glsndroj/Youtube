"use client";
// Student information
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [printName, setPrintName] = useState("");
  const [printAge, setPrintAge] = useState("");

  //   const [student, setStudent] = useState([]);

  const studentName = () => {
    setPrintName(name);
    setPrintAge(age);
  };
  //   const studentAge = (e) => {
  //     setAge(e.target.value);
  //   };

  return (
    <div className="flex flex-col items-center mt-[500px] gap-7">
      <div className="w-[300px] h-[30px] flex items-center justify-center gap-5 ">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter a name"
          className="border-1 rounded-sm"
        />
      </div>
      <div className="w-[300px] h-[30px] flex items-center justify-center gap-5 ">
        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter a age"
          className="border-1 rounded-sm"
          type="text"
        />
      </div>
      <button
        onClick={studentName}
        className="bg-amber-500 py-2 px-4 rounded-md active:bg-amber-700 cursor-pointer"
      >
        Add
      </button>
      <div className="studentList flex flex-col">
        <h2 className="font-bold">Students: </h2>
        <p>Student name: {printName} </p>
        <p>Student age: {printAge} </p>
      </div>
    </div>
  );
}
