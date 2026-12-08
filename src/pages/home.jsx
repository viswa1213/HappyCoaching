
import logo from "../assets/logo.png";
import message from "../assets/message.png";
import ladyImg from "../assets/ladyImg.png";
import Arrow from "../assets/Arrow.png";
import Nav from "../components/Nav";
import style1 from "../assets/style1.png";
import edu from "../assets/edu.png";
import consultant from "../assets/consultant.png";
import group from "../assets/group.png";
import style2 from "../assets/style2.png";
import person1 from "../assets/person1.png";
import stars from "../assets/stars.png";
import person2 from "../assets/person2.png";
import person3 from "../assets/person3.png";
import Stars2 from "../assets/Stars2.png";
import lady1 from "../assets/lady1.png";
import lady2 from "../assets/lady2.png";
import book from "../assets/book.png";
import frame from "../assets/Frame.png";
import lady3 from "../assets/lady3.png";
import icon1 from '../assets/icon1.png';
import icon2 from '../assets/icon2.png';
import icon3 from '../assets/icon3.png';

function Home() {
  return (
    <div>
      <section className="min-h-screen w-full bg-[#FAF8F6]">
        {/* Nav bar */}
        <Nav />
        {/* Home page Content */}
        <div className="flex flex-col lg:flex-row gap-10 justify-between mt-24 md:mt-32 lg:mt-40 items-center relative px-6 md:px-12 lg:px-20">
          <img src={style1} alt="" className="absolute -top-8 md:-top-20 left-2 md:left-10 w-16 md:w-auto" />
          <div className="w-full lg:w-180 flex flex-col gap-6 md:gap-10 p-4 md:p-5">
            <div className="text-[#4A556C]">
              Proven strategies backed by science for success.
            </div>
            <div className="text-4xl md:text-5xl lg:text-6xl text-[#333461] font-bold">
              Live life at the full potential
            </div>
            <div className="md:pr-30 text-[#4A556C]">
              I help people to discover their true potential and live a
              fulfilling life... Discover the simple 3 steps that I discovered
              to hack productivity. It just works and it is begin using backed
              by science. Wanna transform your life?
            </div>
            <div className="h-11 w-full sm:w-70 bg-[#20AD96] text-white rounded-[10px] flex justify-center items-center text-8">
              get your free guide now
            </div>
          </div>
          <div className="relative w-full lg:w-auto flex justify-center">
            <img src={ladyImg} alt="" className="w-full max-w-[420px] h-auto" />
            <div className="h-24 md:h-30 w-56 md:w-60 bg-white absolute -top-6 md:-top-10 -left-6 md:-left-30 flex justify-evenly items-center">
              <img src={Arrow} alt="" className="" />
              <div className="h-20 w-30 flex flex-col justify-center">
                <div className="text-4xl font-bold">100%</div>
                <div className="text-[10px]">Success Rate this year</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="min-h-screen w-full flex flex-col justify-center items-center relative px-6 md:px-12 lg:px-20">
        <img src={style2} alt="" className="absolute top-8 md:top-23 left-2 md:left-33 w-12 md:w-auto" />
        <div className="w-full max-w-[1200px] m-4 md:m-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-50 mt-10 md:mt-20">
            <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#333461]">
              I can help you in these particular areas.
            </div>
            <div className="flex flex-col gap-6 md:gap-10 w-full lg:w-1/2">
              <div className="text-[#4A556C]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
              <div className="text-[#4A556C]">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae
                vitae dicta sunt explicabo.
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[1200px] m-4 md:m-10 flex flex-col md:flex-row justify-evenly items-stretch gap-6">
          <div className="h-auto w-full md:w-100 flex flex-col justify-center gap-8 md:gap-10 p-5">
            <img src={edu} alt="" className="h-20 w-20" />
            <div className="h-auto w-full md:w-75 flex flex-col justify-center gap-5">
              <div className="text-2xl text-[#041434] font-bold">
                1:1 Coaching
              </div>
              <div className="text-[#4A556C]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
          </div>
          <div className="h-auto w-full md:w-100 flex flex-col justify-center gap-8 md:gap-10 p-5">
            <img src={consultant} alt="" className="h-20 w-20" />
            <div className="h-auto w-full md:w-75 flex flex-col justify-center gap-5">
              <div className="text-2xl text-[#041434] font-bold">
                Consultation
              </div>
              <div className="text-[#4A556C]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
          </div>
          <div className="h-auto w-full md:w-100 flex flex-col justify-center gap-8 md:gap-10 p-5">
            <img src={group} alt="" className="h-20 w-20" />
            <div className="h-auto w-full md:w-75 flex flex-col justify-center gap-5">
              <div className="text-2xl text-[#041434] font-bold">
                Group Coaching Sessions
              </div>
              <div className="text-[#4A556C]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua minim
                veniam.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="min-h-screen w-full bg-[#FAF8F6] p-6 md:p-12 lg:p-25 flex flex-col justify-baseline gap-10">
        <div className="w-full max-w-[560px] text-3xl md:text-4xl lg:text-5xl text-[#4A556C] font-bold">
          Hear out what my clients say about me.
        </div>
        <div className="flex flex-col md:flex-row justify-between items-stretch gap-6">
          <div className="h-auto w-full md:w-100 bg-white flex flex-col justify-around p-8 md:p-10 hover:animate-pulse">
            <div>
              "I gained so much confidence in my ability to connect and deepen
              my relationships with people. "
            </div>
            <div className="text-2xl font-bold text-[#4A556C]">Jane</div>
            <img src={person1} alt="" className="h-15 w-15" />
            <img src={stars} alt="" className="h-7 w-30" />
          </div>
          <div className="h-auto w-full md:w-100 bg-white flex flex-col justify-around p-8 md:p-10">
            <div>
              "I gained so much confidence in my ability to connect and deepen
              my relationships with people. "
            </div>
            <div className="text-2xl font-bold text-[#4A556C]">Catherine</div>
            <img src={person2} alt="" className="h-15 w-15" />
            <img src={Stars2} alt="" className="h-7 w-30" />
          </div>
          <div className="h-auto w-full md:w-100 bg-white flex flex-col justify-around p-8 md:p-10">
            <div>
              "I gained so much confidence in my ability to connect and deepen
              my relationships with people. "
            </div>
            <div className="text-2xl font-bold text-[#4A556C]">Jane</div>
            <img src={person3} alt="" className="h-15 w-15" />
            <img src={Stars2} alt="" className="h-7 w-30" />
          </div>
        </div>
      </section>

      <section className="min-h-screen w-full px-6 md:px-12 lg:px-20">
        <div className="flex flex-col justify-center items-center p-6 md:p-12 lg:p-20 gap-10">
          <div className="w-full max-w-[640px] text-[#333461] text-3xl md:text-4xl lg:text-5xl font-bold ">
            Stay Motivated, read the{" "}
            <div className="ml-10 m-3">weekly blog articles.</div>
          </div>
          <div className="w-full flex flex-col lg:flex-row justify-center items-stretch gap-6">
            <div className="h-auto w-full sm:w-[340px] lg:w-100 border border-[#EDEFF5] flex flex-col items-center ">
              <img src={lady1} alt="" className="h-40 md:h-48 w-full object-cover" />
              <div className="flex flex-col justify-center items-center gap-8 p-8">
                <div className="text-2xl text-[#333461]">
                  Balancing your love and work life.
                </div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  minim veniam.
                </div>
              </div> 
            </div>
            <div className="h-auto w-full sm:w-[340px] lg:w-100 border border-[#EDEFF5] flex flex-col items-center ">
              <img src={book} alt="" className="h-40 md:h-48 w-full object-cover" />
              <div className="flex flex-col justify-center items-center gap-8 p-8">
                <div className="text-2xl text-[#333461]">
                  A short break from Social Media is important.
                </div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  minim veniam.
                </div>
              </div>
            </div>
            <div className="h-auto w-full sm:w-[340px] lg:w-100 border border-[#EDEFF5] flex flex-col items-center ">
              <img src={lady2} alt="" className="h-40 md:h-48 w-full object-cover" />
              <div className="flex flex-col justify-center items-center gap-8 p-8">
                <div className="text-2xl text-[#333461]">
                  How to be 1% Better Every Day
                </div>
                <div>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua
                  minim veniam.
                </div>
              </div>
            </div>
          </div>
          <div className="h-15 w-full sm:w-70 bg-[#20AD96] rounded-2xl flex justify-center items-center text-white">
            Read More blogs
          </div>
        </div>
      </section>

      <section className="min-h-screen w-full">
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-30 p-6 md:p-12 lg:p-30">
          <div className="w-full lg:w-150 flex flex-col justify-start items-start gap-8 md:gap-10 p-6 md:p-10">
            <div className="text-3xl md:text-4xl lg:text-5xl">
              Don’t miss out on my ‘Live life at the full potential’ free guide
            </div>
            <div>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua minim
              veniam.
            </div>
            <div>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.{" "}
            </div>
            <div className="h-11 w-full sm:w-80 bg-[#20AD96] rounded-3xl flex justify-center items-center text-white">
              Get your free guide now
            </div>
          </div>
          <div className="relative w-full max-w-[520px]">
            {" "}
            <div className="absolute h-24 md:h-30 w-24 md:w-30 bg-[#20AD96] rounded-[100px] -right-4 md:-right-8 -top-4 md:-top-8 flex justify-center items-center text-white font-bold">
              {" "}
              Free Guide !
            </div>
            <img src={frame} alt="" className="w-full h-auto" />
          </div>
        </div>
      </section>

      <section className="min-h-screen w-full flex justify-center items-center px-6 md:px-12">
        <div className="w-full max-w-[1200px] h-auto bg-[#FAF8F6] rounded-[20px] flex flex-col md:flex-row justify-between items-center p-6 md:p-10 gap-6 md:gap-10 relative ">
          <div className="flex flex-col justify-center items-start gap-6 md:gap-10 w-full md:w-1/2">
            <div className="text-3xl md:text-4xl text-[#333461] font-bold">
              Get 15-Minutes Complimentary <br />
              online session.
            </div>
            <div className="text-[#4A556C80]">
              Limited Period Offer. Claim Now.
            </div>
            <div className="h-12 md:h-15 w-full sm:w-60 bg-[#20AD96] flex justify-center items-center rounded-[10px] text-white">
              Book Now
            </div>
          </div>
          <img src={lady3} alt="" className="static md:absolute h-auto md:h-90 w-[260px] md:w-auto self-end md:self-auto md:right-1 md:bottom-0" />
        </div>
      </section>

      <section className="bg-[#FAF8F6] w-full py-10 md:py-20 px-6 md:px-12 lg:px-20 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex flex-col justify-center items-start gap-2">
          <div className="text-2xl md:text-3xl text-[333461] font-bold">
            Get notified when I publish new articles
          </div>
          <div className="text-[#4A556C]">
            Stay up to date with the latest news, announcements, and articles.
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 w-full lg:w-auto">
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

      <section className="w-full flex flex-col justify-center gap-8 px-6 md:px-12 lg:px-20 py-10">
        <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-8 md:gap-10">
          <div className="w-full md:w-100 flex flex-col justify-start items-start gap-10 ">
            <div className="flex justify-center items-center gap-5 relative">
              <img src={message} alt=""  className="absolute h-3 w-3 left-1.5"/>
              <img src={logo} alt="" />
              <div className="text-[20px]">Happy Coaching</div>
            </div>
            <div className="text-[#4A556C80]">
              Design amazing digital experiences that create more happy in the
              world.
            </div>
          </div>
          <div className="w-full md:w-100 flex flex-col justify-start items-start gap-5">
            <div>Pages</div>
            <div className="flex flex-col justify-start items-start gap-5 text-[#4A556C80]">
              <div>home</div>
              <div>Services</div>
              <div>About us</div>
              <div>Extra Sales/Landingpage</div>
              <div>Free guide</div>
            </div>
          </div>
          <div className="w-full md:w-100 flex flex-col justify-start items-start gap-5">
            <div>Contact</div>
            <div className="flex flex-col justify-start items-start gap-5 text-[#4A556C80]">
              <div>+123 456 789</div>
              <div>hello@happydigital.nl</div>
              <div>Instagram</div>
              <div>LinkedIn</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center"><hr className="border-0.1 w-full md:w-310 md:ml-10 md:mr-10 border-[#D0D5DD]" /></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0 p-6 md:p-10">
          <div className="flex gap-2 font-bold"><div className="text-[#4A556C80]">Made by</div> Viswa❤️</div>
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
export default Home;
0;
