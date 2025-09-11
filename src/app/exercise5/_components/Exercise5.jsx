import React from "react";

export const Exercise5 = (props) => {
  const {
    input,
    setInput,
    name,
    setName,
    printName,
    setPrintName,
    studentName,
  } = props;
  return (
    <div className="flex flex-col items-center mt-20 gap-5">
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter input"
          className="border-1 rounded-sm"
          type="text"
        />
      </div>
      <button
        onClick={() => {
          studentName(), setName();
        }}
        className=" w-[100px] h-[40px] bg-amber-500 py-2 px-4 rounded-md active:bg-amber-700 cursor-pointer text-center"
      >
        Add
      </button>
      <div className="List flex flex-col">
        <h2 className="font-bold flex flex-col">Students: </h2>
        <p>Student name: {printName} </p>
      </div>
    </div>
  );
};
