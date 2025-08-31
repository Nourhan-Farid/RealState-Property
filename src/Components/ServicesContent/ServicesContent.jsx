import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Aos from 'aos'
import house1 from "../../assets/images/house.png"
import building1 from "../../assets/images/building.png"
import house2 from "../../assets/images/realState.png"
import building2 from "../../assets/images/saleHouse.png"
import house3 from "../../assets/images/house3.png"
import house4 from "../../assets/images/house4.png"


export default function ServicesContent() {
    useEffect(() => {
        Aos.init();
    }, [])

    return (
        <div className='relative py-14 bg-[#F2F3F6]'>
            <div className="flex w-[88vw] mx-auto justify-around items-center flex-wrap gap-y-8 ">
                <div data-aos="fade-up" data-aos-delay="300" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={house1} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>Quality Properties</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="400" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={house3} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>Top Rated Agent</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>

                <div data-aos="fade-up" data-aos-delay="500" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={building1} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>House for Sale</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="600" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={house2} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>Real Estate Agent</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="300" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={house4} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>Our Properties</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="400" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={building1} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>Property for Sale</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="500" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={house1} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>Real Estate Agent</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
                <div data-aos="fade-up" data-aos-delay="600" data-aos-once="true" className="flex flex-col justify-center items-start text-left px-11 py-10 bg-white rounded-md">
                    <img src={building2} className='w-14 mb-3' alt="house1" />
                    <h3 className='text-left text-[#00204a] font-semibold '>House for Sale</h3>
                    <p className='max-w-56 my-2 text-gray-500 text-base'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                    <Link className='text-left text-[#00204a] hover:transition-all before:left-0 before:w-full before:-bottom-2 before:h-[2.5px] before:content-[""] relative before:absolute before:bg-[#00204a] hover:before:w-0 hover:before:transition-all hover:before:duration-300 before:duration-300 '>Learn More</Link>
                </div>
            </div>
        </div>
    )
}
