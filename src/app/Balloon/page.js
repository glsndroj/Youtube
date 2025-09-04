import { Balloon } from "../../Components/Balloon";
const colors = [
  { color: "red" },
  { color: "green" },
  { color: "purple" },
  { color: "yellow" },
  { color: "pink" },
];
export default function Home() {
  return (
    <div className="flex justify-center mt-[200px]">
      {colors.map((color) => {
        return <Balloon> </Balloon>;
      })}
    </div>
  );
}
