import HomeSlider from '../HomeSlider/HomeSlider'
import PopularProperties from '../PopularProperties/PopularProperties'
import ServicesCarousel from '../ServicesCarousel/ServicesCarousel'
import CustomerSays from '../CustomerSays/CustomerSays'
import OurAgents from '../OurAgents/OurAgents'
import Application from '../Application/Application'
import PerfectHome from '../PerfectHome/PerfectHome'
import ScrollingUpIcon from '../ScrollingUpIcon/ScrollingUpIcon'
export default function Home() {
  return (
    <div >
      <HomeSlider />
      <div className=" absolute flex justify-center w-full items-center flex-col z-50 -mt-[480px] mx-auto text-center font-['Work_Sans']">
        <h1 className="animate__animated animate__fadeInUp flex justify-center items-center text-[40px] font-bold text-white text-center z-50 mx-auto mb-7">Easiest way to find your dream home</h1>
        <form className="animate__animated animate__fadeInUp animate__delay-0.5s animate__slow flex justify-between items-center w-fit font-medium text-white z-50 mx-auto">
          <input type="text" placeholder="Your ZIP code or City. e.g. New York" className="sm:w-[350px] lg:w-[500px] h-12 rounded-full px-5 sm:text-sm lg:text-base me-2 text-black placeholder:text-gray-500 focus:outline-none" />
          <button className="bg-teal-900 text-lg text-white font-medium rounded-full h-12 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">Search</button>
        </form>
      </div>
      <ScrollingUpIcon />
      <PopularProperties />
      <ServicesCarousel />
      <CustomerSays />
      <PerfectHome />
      <Application />
      <OurAgents />
    </div>
  )
}
