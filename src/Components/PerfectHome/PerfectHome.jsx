import house from "../../assets/images/hero_bg_3.jpg"
import dots from "../../assets/images/dots.png"
import CountUp from '../CountUp/CountUp'



export default function PerfectHome() {
    return (
        <div className="bg-[#F2F3F6] py-10">
            <div className="relative  font-['Work_Sans'] py-0" >
                <div className="text-center mx-auto max-w-[600px] pb-5">
                    <h3 className='font-medium text-[34px] text-[#00204a] my-5'>Let's find home that's perfect for you</h3>
                    <p className='text-sm my-3 text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam enim pariatur similique debitis vel nisi qui reprehenderit.</p>
                </div>
                <div className="flex justify-start lg:justify-around justify-items-center lg:justify-items-center mx-5 md:mx-24 lg:mx-10  flex-wrap lg:flex-nowrap">
                    <div className="flex flex-col justify-start justify-items-start items-start lg:items-center order-2 lg:order-1 mt-24 lg:mt-5">
                        <div className="flex group mb-10">
                            <div className="icon flex items-center justify-center w-20 h-20 lg:w-16 lg:h-14 xl:w-20 xl:h-20 border rounded-full bg-[#e3e4e4] text-black transition-all group-hover:border-[#00204a] group-hover:bg-white group-hover:text-[#00204a] group-hover:transition-all group-hover:scale-105">
                                <i className="fa-solid fa-house" />
                            </div>
                            <div className="ms-5 text-left">
                                <h4 className="text-lg text-[#00204a] font-semibold">2M Properties</h4>
                                <p className="text-gray-500 max-w-[300px] md:max-w-none text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                            </div>
                        </div>
                        <div className="flex group mb-10">
                            <div className="icon flex items-center justify-center w-20 h-20 lg:w-16 lg:h-14 xl:w-20 xl:h-20 border rounded-full bg-[#e3e4e4] text-black transition-all group-hover:border-[#00204a] group-hover:bg-white group-hover:text-[#00204a] group-hover:transition-all group-hover:scale-105">
                                <i className="fa-solid fa-user" />
                            </div>
                            <div className="ms-5 text-left">
                                <h4 className="text-lg text-[#00204a] font-semibold">Top Rated Agents</h4>
                                <p className="text-gray-500  max-w-[300px] md:max-w-none text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                            </div>
                        </div>
                        <div className="flex group mb-10">
                            <div className="icon flex items-center justify-center w-20 h-20 lg:w-16 lg:h-14 xl:w-20 xl:h-20 border rounded-full bg-[#e3e4e4] text-black transition-all group-hover:border-[#00204a] group-hover:bg-white group-hover:text-[#00204a] group-hover:transition-all group-hover:scale-105">
                                <i className="bx bx-shield-quarter text-2xl" />
                            </div>
                            <div className="ms-5 text-left">
                                <h4 className="text-lg text-[#00204a] font-semibold">Legit Properties</h4>
                                <p className="text-gray-500  max-w-[300px] md:max-w-none text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                            </div>
                        </div>

                    </div>
                    <div className="w-[700px] lg:p-10 xl:pe-5 order-1 lg:order-2">
                        <div className="relative image">
                            <img src={house} alt="house" className='relative z-10' />
                            <img src={dots} alt="dots" className='absolute right-0 -bottom-10 md:-right-[71px] md:-bottom-[51px] xl:-right-[60px]' />
                        </div>
                    </div>
                </div>
            </div>
            <CountUp />
        </div>

    )
}
