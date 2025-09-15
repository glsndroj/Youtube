import { Balloon } from "../../components/Balloon";
const colorthemes = [
  {
    maincolor: "red",
  },
  {
    maincolor: "green",
  },
  {
    maincolor: "orange",
  },
  {
    maincolor: "yellow",
  },
  {
    maincolor: "purple",
  },
];
export default function Home() {
  return (
    <div className="flex justify-center mt-[200px]">
      {colorthemes.map((colortheme, index) => (
        <Balloon
          num={index + 1}
          key={index + Math.random()}
          maincolor={colortheme.maincolor}
        ></Balloon>
      ))}
    </div>
  );
}
