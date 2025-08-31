import dots from "../../assets/images/dots.png"
import house1 from "../../assets/images/hero_bg_3.jpg"
import house2 from "../../assets/images/hero_bg_2.jpg"
import img1 from '../../assets/images/img_1.jpg'
import img2 from '../../assets/images/img_2.jpg'
import img3 from '../../assets/images/img_3.jpg'

export default function AboutContent() {
    return (
        <div className='my-10 mx-auto'>
            <div className='relative p-20 lg:px-24 lg:py-14 '>
                <h2 className='text-left text-[#00204a] font-semibold text-3xl mb-4'>About Us</h2>
                <div className="flex justify-around justify-items-center flex-wrap lg:flex-nowrap">
                    <div className="me-4">
                        <p className='mb-4 text-[#313131]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam enim pariatur similique debitis vel nisi qui reprehenderit totam? Quod maiores.</p>
                        <p className='mb-4 text-[#313131]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni saepe, explicabo nihil. Est, autem error cumque ipsum repellendus veniam sed blanditiis unde ullam maxime veritatis perferendis cupiditate, at non esse!</p>
                        <p className='mb-4 text-[#313131]'>Enim, nisi labore exercitationem facere cupiditate nobis quod autem veritatis quis minima expedita. Cumque odio illo iusto reiciendis, labore impedit omnis, nihil aut atque, facilis necessitatibus asperiores porro qui nam.</p>
                    </div>
                    <div className="mt-10 lg:mt-0">
                        <p className='mb-4 text-[#313131]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni saepe, explicabo nihil. Est, autem error cumque ipsum repellendus veniam sed blanditiis unde ullam maxime veritatis perferendis cupiditate, at non esse!</p>
                        <p className='mb-4 text-[#313131]'>Enim, nisi labore exercitationem facere cupiditate nobis quod autem veritatis quis minima expedita. Cumque odio illo iusto reiciendis, labore impedit omnis, nihil aut atque, facilis necessitatibus asperiores porro qui nam.</p>
                    </div>
                </div>
            </div>
            <div className="flex justify-start lg:justify-around justify-items-center lg:justify-items-center mx-5 md:mx-24 lg:mx-10 py-10 flex-wrap lg:flex-nowrap">
                <div className="flex flex-col justify-start justify-items-start items-start lg:items-center order-2 lg:order-1 mt-24 lg:mt-5">
                    <div className="flex group mb-10">
                        <div className="icon flex items-center justify-center w-20 h-20 lg:w-16 lg:h-14 xl:w-20 xl:h-20 border rounded-full bg-[#e3e4e4] text-black transition-all group-hover:border-[#00204a] group-hover:bg-white group-hover:text-[#00204a] group-hover:transition-all group-hover:scale-105">
                            <i className="fa-solid fa-house" />
                        </div>
                        <div className="ms-5 text-left">
                            <h4 className="text-lg text-[#00204a] font-semibold">Quality properties</h4>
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
                            <h4 className="text-lg text-[#00204a] font-semibold">Easy and safe</h4>
                            <p className="text-gray-500  max-w-[300px] md:max-w-none text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                        </div>
                    </div>

                </div>
                <div className="w-[700px] lg:p-10 xl:pe-5 order-1 lg:order-2">
                    <div className="relative image">
                        <img src={house1} alt="house" className='relative z-10' />
                        <img src={dots} alt="dots" className='absolute right-0 -bottom-10 md:-right-[71px] md:-bottom-[51px] xl:-right-[60px]' />
                    </div>
                </div>
            </div>
            <div className="flex justify-start lg:justify-around justify-items-center lg:justify-items-center mx-5 md:mx-24 lg:mx-10 mb-10 py-10 flex-wrap lg:flex-nowrap">

                <div className="w-[700px]">
                    <div className="relative image">
                        <img src={house2} alt="house" className='relative z-10' />
                        <img src={dots} alt="dots" className='absolute right-0 -bottom-10 md:-right-[71px] md:-bottom-[51px]' />
                    </div>
                </div>
                <div className="flex flex-col justify-start justify-items-end items-start lg:items-center md:ms-10 mt-24 lg:mt-5">
                    <div className="flex group mb-10">
                        <div className="icon flex items-center justify-center w-20 h-20 lg:w-16 lg:h-14 xl:w-20 xl:h-20 border rounded-full bg-[#e3e4e4] text-black transition-all group-hover:border-[#00204a] group-hover:bg-white group-hover:text-[#00204a] group-hover:transition-all group-hover:scale-105">
                            <i className="fa-solid fa-house" />
                        </div>
                        <div className="ms-5 text-left">
                            <h4 className="text-lg text-[#00204a] font-semibold">Quality properties</h4>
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
                            <h4 className="text-lg text-[#00204a] font-semibold">Easy and safe</h4>
                            <p className="text-gray-500  max-w-[300px] md:max-w-none text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iste.</p>
                        </div>
                    </div>

                </div>
            </div>
            <div className="flex justify-around justify-items-center pt-10 lg:mx-20 flex-wrap lg:flex-nowrap gap-4">
                <div data-aos="fade-up" data-aos-delay="300" data-aos-once="true" className="max-w-[400px] h-96 ">
                    <img className='w-full h-full' src={img1} alt="img1" />
                </div>
                <div data-aos="fade-up" data-aos-delay="300" data-aos-once="true" className="max-w-[400px] h-96 lg:mt-8 ">
                    <img className='w-full h-full' src={img3} alt="img3" />
                </div>
                <div data-aos="fade-up" data-aos-delay="400" data-aos-once="true" className="max-w-[400px] h-96">
                    <img className='w-full h-full' src={img2} alt="img2" />
                </div>

            </div>
        </div>
    )
}
