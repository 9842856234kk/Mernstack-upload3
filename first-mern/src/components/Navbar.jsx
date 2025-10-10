import { IoSettingsOutline } from "react-icons/io5";
import knav from "../assets/knav.png";

export default function Navbar() {
  return (
    <div className="flex justify-between text-center text-white items-center px-4 bg-red-400 h-15">
      <div className=" h-15 w-18 flex p-2">
        <img src={knav} alt="" />
        profile
      </div>
      <div>Krishna Prasad koirala</div>
      <div className=" flex items-center gap-2">
        <div>
          <IoSettingsOutline />
        </div>
        Setting
      </div>
    </div>
  );
}
