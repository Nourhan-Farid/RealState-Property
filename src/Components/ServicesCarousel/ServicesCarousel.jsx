import { useEffect } from 'react'
import house1 from "../../assets/images/house.png"
import building1 from "../../assets/images/building.png"
import house2 from "../../assets/images/realState.png"
import building2 from "../../assets/images/saleHouse.png"
import { Link } from 'react-router-dom'
import Aos from 'aos'


export default function ServicesCarousel() {

    useEffect(() => {
        Aos.init();
    }, [])

    return (
        <div className='relative py-10 bg-[#F2F3F6]'>
            <div className="flex w-[90vw] mx-auto justify-around items-center flex-wrap gap-y-8 ">
                <div data-aos="fade-up" data-aos-delay="300" data-aos-once="true" className="flex flex-col justify-center items-center text-center px-12 py-12 bg-white rounded-md">
                    <img src={house1} className='w-16 mb-3' alt="house1" />
                    <h3 className='text-center text-[#00204a] font-semibold text-xl'>Our Properties</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Our properties are designed to meet the needs of our clients. Our property listings cater to every need and budget.</p>
                    <Link className='text-center text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="500" data-aos-once="true" className="flex flex-col justify-center items-center text-center px-12 py-12 bg-white rounded-md">
                    <img src={building1} className='w-16 mb-3' alt="house1" />
                    <h3 className='text-center text-[#00204a] font-semibold text-xl'>Property for Sale</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Explore our wide selection of properties for sale, find the perfect investment or your next dream home today.</p>
                    <Link className='text-center text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="400" data-aos-once="true" className="flex flex-col justify-center items-center text-center px-12 py-12 bg-white rounded-md">
                    <img src={house2} className='w-16 mb-3' alt="house1" />
                    <h3 className='text-center text-[#00204a] font-semibold text-xl'>Real Estate Agent</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Our expert real estate agents are dedicated to making your buying or selling experience smooth, efficient.</p>
                    <Link className='text-center text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="600" data-aos-once="true" className="flex flex-col justify-center items-center text-center px-12 py-12 bg-white rounded-md">
                    <img src={building2} className='w-16 mb-3' alt="house1" />
                    <h3 className='text-center text-[#00204a] font-semibold text-xl'>House for Sale</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Find your dream house with us, Explore top-quality homes in prime locations with unparalleled service.</p>
                    <Link className='text-center text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
            </div>
        </div>
    )
}
