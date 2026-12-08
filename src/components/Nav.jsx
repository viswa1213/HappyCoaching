import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import message from "../assets/message.png";

function Nav() {
  const Navigate = useNavigate();

  const handleHome = () =>{
    Navigate("/");
  };
  const handleService = () =>{
    Navigate("/Service");
  };

  return (
    <div>
      <nav className="w-full h-auto md:h-15 flex flex-col md:flex-row justify-between items-start md:items-center font-sans bg-white px-6 md:px-12 lg:px-20 py-4 md:py-0 gap-4">
        <div className="flex justify-center items-center gap-5">
          <div className="relative">
            <img
              src={message}
              alt=""
              className="absolute h-4 w-4 right-3 top-2 animate-spin hover:animate-none"
            />
            <img src={logo} alt="" className="h-8 w-10" />
          </div>
          <div>Happy Coaching</div>
        </div>
        <div className="flex flex-col md:flex-row flex-wrap justify-center md:justify-start items-start md:items-center gap-4 md:gap-8 lg:gap-10 w-full md:w-auto">
          <div onClick={handleHome} className="hover:underline cursor-grab">home</div>
          <div onClick={handleService} className="hover:underline cursor-grab">services</div>
          <div className="hover:underline cursor-grab">About us</div>
          <div className="hover:underline cursor-grab">extra salesPages</div>
          <div className="h-10 md:h-8 w-full md:w-50 bg-[#20AD96] text-white rounded-[5px] flex justify-center items-center text-10 hover:underline cursor-grabbing">
            get your free guide now
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Nav;