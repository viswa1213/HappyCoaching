import logo from "../assets/logo.png";
import message from "../assets/message.png";

function Nav() {
  return (
    <div>
      <nav className="w-360 h-15 flex justify-between items-center font-sans bg-white">
        <div className="ml-20 flex justify-center items-center gap-5">
          <div className="relative">
            <img
              src={message}
              alt=""
              className="absolute h-4 w-4 right-3 top-2"
            />
            <img src={logo} alt="" className="h-8 w-10" />
          </div>
          <div>Happy Coaching</div>
        </div>
        <div className="flex justify-center items-center gap-10 ml-20">
          <div>home</div>
          <div>services</div>
          <div>About us</div>
          <div>extra salesPages</div>
          <div className="h-8 w-50 bg-[#20AD96] text-white rounded-[5px] flex justify-center items-center text-10">
            get your free guide now
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Nav;
