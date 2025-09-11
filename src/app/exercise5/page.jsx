"use client";
//Jagsaalt
import { useState } from "react";
import { Exercise5 } from "./_components/Exercise5";

const datas = [];

export default function Home() {
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [printName, setPrintName] = useState("");

  const studentName = () => {
    setPrintName(name);
  };
  return (
    <Exercise5
      input={input}
      setInput={setInput}
      name={name}
      setName={setName}
      printName={printName}
      setPrintName={setPrintName}
      studentName={studentName}
    />
  );
}
