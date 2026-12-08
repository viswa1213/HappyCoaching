import Navbar from "../components/Nav";
import Person4 from "../assets/person4.jpg";
import group from "../assets/group.png";
import consultant from "../assets/consultant.png";
import edu from "../assets/edu.png";
import ladyimg from "../assets/ladyImg.png";
import schedule from "../assets/schedule.png";
import sIcon from "../assets/sIcon.png";
import ready from "../assets/ready.png";
import cIcon from "../assets/cIcon.png";
import Minus from "..//assets/Minus.png";
import BottomNav from "../components/BottomNav";

function Service() {
  return (
    <div>
      <div className="min-h-screen w-full bg-[#FAF8F6]">
        <Navbar />
        <div className="flex flex-col lg:flex-row justify-around items-center gap-10 p-6 md:p-12 lg:p-30">
          <div className="w-full lg:w-130 flex flex-col gap-5 items-start justify-center">
            <div className="text-[#4A556C] opacity-50">
              I can help you in these patricular areas.
            </div>
            <div className="text-3xl md:text-4xl lg:text-[50px] text-[#333461] font-bold">
              I help people to discover their true potential
            </div>
            <div className="text-[#4A556C]">
              I help people to discover their true potential and live a
              fulfilling life... Discover the simple 3 steps that I discovered
              to hack productivity. It just works and it is begin using backed
              by science. Wanna transform your life?
            </div>
          </div>
          <img src={Person4} alt="" className="w-full max-w-[420px] h-auto" />
        </div>
      </div>

      <section className="min-h-screen w-full flex flex-col justify-center items-center gap-10 mt-10 px-6 md:px-12 lg:px-20">
        <div className="w-full max-w-[1200px] flex items-center justify-center">
          <div className="w-full lg:w-150 text-3xl md:text-4xl lg:text-[50px] text-[#333461] font-bold">
            I can help you in these <div>particular areas.</div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-6 lg:gap-10 w-full max-w-[1200px]">
          <div className="w-full lg:w-100 flex flex-col gap-6">
            <div className="bg-white h-auto w-full border border-[#EDEFF5] flex flex-col items-start gap-5 p-6 md:p-10">
              <img src={group} alt="" />
              <div className="text-[#20AD96] text-2xl font-bold">
                Group Coaching Sessions
              </div>
              <div>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
            <div className="bg-white h-auto w-full border border-[#EDEFF5] flex flex-col items-start gap-5 p-6 md:p-10">
              <img src={consultant} alt="" />
              <div className="text-[#041434] text-2xl font-bold">
                Consultation
              </div>
              <div>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
          </div>
          <div className="w-full lg:w-100 flex flex-col gap-6 lg:mt-15">
            <div className="bg-white h-auto w-full border border-[#EDEFF5] flex flex-col items-start gap-5 p-6 md:p-10">
              <img src={edu} alt="" />
              <div className="text-[#041434] text-2xl font-bold">
                Online course
              </div>
              <div>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
            <div className="bg-white h-auto w-full border border-[#EDEFF5] flex flex-col items-start gap-5 p-6 md:p-10">
              <img src={edu} alt="" />
              <div className="text-[#041434] text-2xl font-bold">
                1:1 Coaching
              </div>
              <div>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen w-full flex flex-col justify-center items-center gap-12 md:gap-20 p-6 md:p-12 lg:p-30">
        <div className="w-full p-4 md:p-5 flex flex-col gap-5">
          <div className="w-full md:w-100 flex flex-col gap-5">
            <div className="text-[#4A556C80]">How does it work?</div>
            <div className="text-3xl font-bold text-[#333461]">
              Are you ready to transform your life?
            </div>
            <div className="text-[#4A556CB2]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua minim
              veniam.
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col lg:flex-row items-start lg:items-center gap-8">
          <div className="w-full lg:w-300 flex flex-col gap-5">
            <div className="h-auto w-full lg:w-170 flex gap-5">
              <img src={cIcon} alt="" className="h-10 w-10" />
              <div className="flex flex-col gap-5">
                <div className="text-2xl font-bold">Talk to me first</div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt.
                </div>
              </div>
            </div>
            <div className="h-auto w-full lg:w-170 flex gap-5">
              <img src={schedule} alt="" className="h-10 w-10" />
              <div className="flex flex-col gap-5">
                <div className="text-2xl font-bold">Schedule a meeting</div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt.
                </div>
              </div>
            </div>
            <div className="h-auto w-full lg:w-170 flex gap-5">
              <img src={sIcon} alt="" className="h-10 w-10" />
              <div className="flex flex-col gap-5">
                <div className="text-2xl font-bold">Online consultation</div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt.
                </div>
              </div>
            </div>
            <div className="h-auto w-full lg:w-170 flex gap-5">
              <img src={ready} alt="" className="h-10 w-10" />
              <div className="flex flex-col gap-5">
                <div className="text-2xl font-bold">
                  Ready to start? Let’s talk!
                </div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt.
                </div>
              </div>
            </div>
          </div>
          <img src={ladyimg} alt="" className="w-full max-w-[420px] h-auto" />
        </div>
      </section>

      <section className="min-h-screen w-full flex flex-col justify-center items-center gap-10 px-6 md:px-12 lg:px-20">
        <div className="w-full max-w-[600px] flex flex-col justify-center items-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#333461] flex justify-center items-center">
            Good to know.
          </h1>
          <p className="text-[#4A556C] flex justify-center items-center">
            Everything you need to know about the my services.
          </p>
        </div>
        <div className="w-full max-w-[960px] flex flex-col gap-8 md:gap-10 p-6 md:p-10">
          <div className="flex flex-col gap-5">
            <div className="flex justify-between ">
              <div>How long does the coaching process take?</div>
              <img src={Minus} alt="" />
            </div>
            <div className="text-[#4A556C]">
              Yes, you can try us for free for 30 days. If you want, we’ll
              provide you with a free, personalized 30-minute onboarding call to
              get you up and running as soon as possible.
            </div>
          </div>
          <div className="h-1 bg-[#E4E7EC]"></div>
          <div className="">
            <div className="flex justify-between">
              <div>What if I wanted to end my coaching engagement?</div>
              <img src={Minus} alt="" />
            </div>
          </div>
          <div className="h-1 bg-[#E4E7EC]"></div>
          <div className="">
            <div className="flex justify-between">
              <div>Can I change through coaching?</div>
              <img src={Minus} alt="" />
            </div>
          </div>
          <div className="h-1 bg-[#E4E7EC]"></div>
          <div className="">
            <div className="flex justify-between">
              <div>How often do we meet?</div>
              <img src={Minus} alt="" />
            </div>
          </div>
        </div>
        <div className="h-auto bg-[#FAF8F6] w-full max-w-[1200px] rounded-4xl flex flex-col justify-center items-center gap-5 p-6 md:p-10">
          <div className="text-2xl font-bold text-[#333461]">
            Still have questions?
          </div>
          <div>
            Can’t find the answer you’re looking for? Please chat to our
            friendly team.
          </div>
          <button className="h-12 md:h-13 w-full sm:w-70 rounded-2xl bg-[#20AD96] text-white">
            Get in Touch
          </button>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
export default Service;
