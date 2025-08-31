import { useRef } from 'react'
import Slider from 'react-slick'
import img1 from '../../assets/images/img_1.jpg'
import img2 from '../../assets/images/img_2.jpg'
import img3 from '../../assets/images/img_3.jpg'
import img4 from '../../assets/images/img_4.jpg'
import img5 from '../../assets/images/img_5.jpg'
import img6 from '../../assets/images/img_6.jpg'
import img7 from '../../assets/images/img_7.jpg'
import img8 from '../../assets/images/img_8.jpg'


export default function PopularProperties() {

    let sliderRef = useRef(null);
    const next = () => {
        sliderRef.slickNext();
    };
    const previous = () => {
        sliderRef.slickPrev();
    };
    var settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        padding: "60px",
        swipeToSlide: false,
        appendDots: dots => (
            <div
                style={{
                    backgroundColor: "transparent",
                    padding: "0px",
                    width: "fit-content",
                    position: "absolute",
                    bottom: "-40px",
                    left: "50%",
                    transform: "translateX(-50%)",

                }}
            >
                <ul>{dots}</ul>


            </div>
        ),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }

        ]
    };

    return (
        <div className="w-screen relative py-14 mb-20">
            <div className='h-full w-[90vw] font-["Work_Sans"] mx-auto'>
                <div className="flex-col md:flex-row flex md:justify-between items-start  md:items-center py-5">
                    <h3 className='text-[#00204A] text-3xl font font-semibold sm:mb-4 mb-3'>Popular Properties</h3>
                    <button className="bg-teal-900 text-lg text-white font-medium rounded-full mb-3 h-14 w-48 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all focus:ring-zinc-500/50 focus:ring-4">View all properties</button>
                </div>
                <div className='slider-container w-full h-fit'>
                    <Slider ref={slider => {
                        sliderRef = slider;
                    }} {...settings}>
                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img1} alt="img1" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img2} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img3} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img4} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img5} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img6} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img7} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className=" mb-8 bg-[#fffdfd] shadow-md">
                                <div>
                                    <img className='w-full h-80' src={img8} alt="Bg-Hero" />
                                </div>
                                <div className="py-3 px-5">
                                    <p className='text-teal-900 underline underline-offset-8 decoration-2 font-bold text-xl'>$1,291,000</p>
                                    <p className='text-gray-500 text-sm my-3'>5232 California Fake, Ave. 21BC</p>
                                    <h3 className='text-gray-900 text-2xl font-bold mb-3'>California, USA</h3>
                                    <div className="flex justify-start items-center my-3">
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full me-6">
                                            <i className="fa-solid fa-bed text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 beds</span>
                                        </div>
                                        <div className="flex justify-between items-center w-[85px] font-medium rounded-full">
                                            <i className="fa-solid fa-bath text-[#DCDCDC] text-2xl" /> <span className='text-sm'>2 baths</span>
                                        </div>
                                    </div>
                                    <button className="bg-teal-900 text-base my-3 text-white font-medium rounded-full h-10 w-28 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all">See details</button>
                                </div>
                            </div>
                        </div>

                    </Slider>
                    <div className='flex justify-between'>
                        <button className="button bg-[#c4c4c4] hover:bg-[#00204A] hover:text-white text-lg text-black font-normal rounded-full h-8 w-20 transition-all hover:transition-all" onClick={previous}>
                            Prev
                        </button>
                        <button className="button bg-[#DCDCDC] hover:bg-[#00204A] hover:text-white text-lg text-black font-normal rounded-full h-8 w-20 transition-all hover:transition-all" onClick={next}>
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>

    )
}
