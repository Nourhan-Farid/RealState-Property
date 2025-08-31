import { useEffect } from 'react'
import ServicesHero from '../ServicesHero/ServicesHero'
import { Link } from 'react-router-dom'
import Aos from 'aos';
import ServicesContent from '../ServicesContent/ServicesContent';
import CustomerSays from '../CustomerSays/CustomerSays';
import ScrollingUpIcon from '../ScrollingUpIcon/ScrollingUpIcon';


export default function Services() {

  useEffect(() => {
    Aos.init();
  }, [])

  return (
    <div>
      <ServicesHero />
      <div className=" absolute flex justify-center w-full items-center flex-col z-50 -mt-[300px] mx-auto text-center font-['Work_Sans']">
        <h1 data-aos="fade-up" data-aos-delay="300" data-aos-once="true" data-aos-duration="600" className="flex justify-center items-center text-[40px] font-semibold text-white text-center z-50 mx-auto mb-4 font-['Work_Sans']">Services</h1>
        <p data-aos="fade-up" data-aos-delay="400" data-aos-once="true" data-aos-duration="700" className='text-gray-400 text-sm'><Link to={"/"} className='text-white text-sm'>Home</Link> / Services</p>
      </div>
      <ServicesContent />
      <CustomerSays />
      <ScrollingUpIcon />
    </div>
  )
}
