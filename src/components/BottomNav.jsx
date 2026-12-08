import message from "../assets/message.png";
import logo from "../assets/logo.png";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
function BottomNav() {
  return (
    <div className="mt-10">
      <section className="h-auto bg-[#FAF8F6] w-full px-6 md:px-12 lg:px-20 py-10 md:py-20 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <div className="flex flex-col justify-center items-start gap-2 max-w-[560px]">
          <div className="text-2xl md:text-3xl text-[333461] font-bold">
            Get notified when I publish new articles
          </div>
          <div className="text-[#4A556C]">
            Stay up to date with the latest news, announcements, and articles.
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-start sm:items-center gap-4 w-full lg:w-auto">
          <input
            type="text"
            name=""
            id=""
            placeholder="Enter your Email"
            className="bg-white h-10 w-full sm:w-70 rounded-[10px] border border-[#D0D5DD] p-5"
          />
          <button className="h-10 w-full sm:w-50 bg-[#20AD96] rounded-[10px] text-white">
            Subscribe
          </button>
        </div>
      </section>
      <section className="h-auto w-full flex flex-col justify-center gap-8 px-6 md:px-12 lg:px-20 py-10 md:py-16">
        <div className="flex flex-col lg:flex-row justify-center items-start lg:items-center gap-10">
          <div className="h-auto w-full lg:w-100 flex flex-col justify-start items-start gap-10">
            <div className="flex justify-center items-center gap-5 relative">
              <img src={message} alt="" className="absolute h-3 w-3 left-1.5" />
              <img src={logo} alt="" />
              <div className="text-[20px]">Happy Coaching</div>
            </div>
            <div className="text-[#4A556C80]">
              Design amazing digital experiences that create more happy in the
              world.
            </div>
          </div>
          <div className="h-auto w-full lg:w-100 flex flex-col justify-start items-start gap-5">
            <div>Pages</div>
            <div className="flex flex-col justify-start items-start gap-5 text-[#4A556C80]">
              <div>home</div>
              <div>Services</div>
              <div>About us</div>
              <div>Extra Sales/Landingpage</div>
              <div>Free guide</div>
            </div>
          </div>
          <div className="h-auto w-full lg:w-100 flex flex-col justify-start items-start gap-5">
            <div>Contact</div>
            <div className="flex flex-col justify-start items-start gap-5 text-[#4A556C80]">
              <div>+123 456 789</div>
              <div>hello@happydigital.nl</div>
              <div>Instagram</div>
              <div>LinkedIn</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <hr className="border-0.1 w-full max-w-[1240px] ml-2 mr-2 md:ml-10 md:mr-10 border-[#D0D5DD]" />
        </div>
        <div className="h-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 px-2 md:px-10">
          <div className="flex gap-2 font-bold">
            <div className="text-[#4A556C80]">Made by</div> Viswa❤️
          </div>
          <div className="flex justify-center items-center gap-5">
            <img src={icon1} alt="" />
            <img src={icon2} alt="" />
            <img src={icon3} alt="" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default BottomNav;
