export function Balloon({ num, maincolor }) {
  return (
    <div className="balloonContainer w-[200px] h-[200px] flex flex-col items-center animate-[6s_bounce_infinite] ">
      <div
        className="balloon  rounded-full w-[100px] h-[100px] opacity-50 flex items-center justify-center"
        style={{ backgroundColor: maincolor }}
      >
        <p>{num}</p>
      </div>
      <div
        className="balloonAm  w-[10px] h-[10px] [clip-path:polygon(50%_0,_100%_100%,_0_100%)] opacity-50"
        style={{ backgroundColor: maincolor }}
      ></div>
      <div className="balloonRope bg-white w-[1px] h-[100px]"></div>
    </div>
  );
}
