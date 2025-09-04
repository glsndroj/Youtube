import { Balloon } from "../../Components/Balloon";
const colorthemes = ["red", "green", "yellow", "pink", "orange"];
export default function Home() {
  return (
    <div className="flex justify-center mt-[200px]">
      {colorthemes.map((colortheme) => {
        return <Balloon color={colortheme}> </Balloon>;
      })}
    </div>
  );
}
