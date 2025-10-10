export default function Navbar() {
  return (
    <div className="h-screen w-60 bg-purple-500 p-6">
      <div className="border-2 text-center border-black p-2 mx-4 hover:bg-amber-400 cursor-pointer text-white">
        <button className="">Introduction</button>
      </div>
      <br />
      <div className="border-2 text-center border-black p-2 mx-4 hover:bg-amber-400 cursor-pointer text-white">
        <button className=" ">Method</button>
      </div>
      <br />
      <div className="border-2 text-center border-black p-2 mx-4 hover:bg-amber-400 cursor-pointer text-white">
        <button className=" ">Result</button>
      </div>{" "}
      <br />
      <div className="border-2 text-center border-black p-2 mx-4 hover:bg-amber-400 cursor-pointer text-white">
        <button className=" ">Discussion</button>
      </div>
      <br />
      <div className="border-2 text-center border-black p-2 mx-4 hover:bg-amber-400 cursor-pointer text-white">
        <button className=" ">Conclusion</button>
      </div>
      <br />
      <div className="border-2 text-center border-black p-2 mt-14 mx-4 hover:bg-red-400 cursor-pointer text-white">
        <button className=" ">Log-out</button>
      </div>
    </div>
  );
}
