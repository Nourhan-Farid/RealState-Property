import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Slider from 'react-slick'
import person1 from '../../assets/images/person_1-min.jpg'
import person2 from '../../assets/images/person_2-min.jpg'
import person3 from '../../assets/images/person_3-min.jpg'
import person4 from '../../assets/images/person_4-min.jpg'
import person5 from '../../assets/images/person_5-min.jpg'
import person6 from '../../assets/images/person_6-min.jpg'

export default function TeamMembers() {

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
                    bottom: "-50px",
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
        <div className="w-screen relative py-20 mb-16">
            <div className='h-full w-[90vw] font-["Work_Sans"] mx-auto'>
                <div className="flex-col md:flex-row flex md:justify-between items-start  md:items-center py-5 mx-6">
                    <h3 className='text-[#00204A] text-3xl font font-medium sm:mb-4 mb-3'>The Team</h3>
                    <div className='flex justify-between'>
                        <button className="button me-1 bg-[#c4c4c4] hover:bg-[#00204A] hover:text-white text-lg text-black font-normal rounded-full h-8 w-20 transition-all hover:transition-all" onClick={previous}>
                            Prev
                        </button>
                        <button className="button ms-1 bg-[#DCDCDC] hover:bg-[#00204A] hover:text-white text-lg text-black font-normal rounded-full h-8 w-20 transition-all hover:transition-all" onClick={next}>
                            Next
                        </button>
                    </div>
                </div>
                <div className='slider-container w-full h-fit'>
                    <Slider ref={slider => {
                        sliderRef = slider;
                    }} {...settings}>
                        <div className="CardCarousel mx-2">
                            <div className="py-3 px-5 mb-8">
                                <div className='flex flex-col'>
                                    <img className='w-28 rounded-full' src={person1} alt="img1" />

                                </div>
                                <div className="my-4">
                                    <h3 className='text-[#00204a] text-xl font-semibold mb-0'>James Smith</h3>
                                    <div className="flex mb-2">

                                        <p className='text-gray-500 text-sm mt-2'>Designer, Co-founder</p>
                                    </div>
                                    <p className='text-black text-sm'>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                                </div>
                                <div className="social mt-5">
                                    <ul className="flex justify-start items-center">
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className="py-3 px-5 mb-8">
                                <div className='flex flex-col'>
                                    <img className='w-28 rounded-full' src={person2} alt="Bg-Hero" />
                                </div>
                                <div className="my-4">
                                    <h3 className='text-[#00204a] text-xl font-semibold mb-0'>James Smith</h3>
                                    <div className="flex mb-2">

                                        <p className='text-gray-500 text-sm mt-2'>Designer, Co-founder</p>
                                    </div>
                                    <p className='text-black text-sm'>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                                </div>
                                <div className="social mt-5">
                                    <ul className="flex justify-start items-center">
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className="py-3 px-5 mb-8">
                                <div className='flex flex-col'>
                                    <img className='w-28 rounded-full' src={person3} alt="Bg-Hero" />
                                </div>
                                <div className="my-4">
                                    <h3 className='text-[#00204a] text-xl font-semibold mb-0'>James Smith</h3>
                                    <div className="flex mb-2">

                                        <p className='text-gray-500 text-sm mt-2'>Designer, Co-founder</p>
                                    </div>
                                    <p className='text-black text-sm'>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                                </div>
                                <div className="social mt-5">
                                    <ul className="flex justify-start items-center">
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className="py-3 px-5 mb-8">
                                <div className='flex flex-col'>
                                    <img className='w-28 rounded-full' src={person4} alt="Bg-Hero" />
                                </div>
                                <div className="my-4">
                                    <h3 className='text-[#00204a] text-xl font-semibold mb-0'>James Smith</h3>
                                    <div className="flex mb-2">

                                        <p className='text-gray-500 text-sm mt-2'>Designer, Co-founder</p>
                                    </div>
                                    <p className='text-black text-sm'>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                                </div>
                                <div className="social mt-5">
                                    <ul className="flex justify-start items-center">
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className="py-3 px-5 mb-8">
                                <div className='flex flex-col'>
                                    <img className='w-28 rounded-full' src={person5} alt="Bg-Hero" />
                                </div>
                                <div className="my-4">
                                    <h3 className='text-[#00204a] text-xl font-semibold mb-0'>James Smith</h3>
                                    <div className="flex mb-2">

                                        <p className='text-gray-500 text-sm mt-2'>Designer, Co-founder</p>
                                    </div>
                                    <p className='text-black text-sm'>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                                </div>
                                <div className="social mt-5">
                                    <ul className="flex justify-start items-center">
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="CardCarousel mx-2">
                            <div className="py-3 px-5 mb-8">
                                <div className='flex flex-col'>
                                    <img className='w-28 rounded-full' src={person6} alt="Bg-Hero" />
                                </div>
                                <div className="my-4">
                                    <h3 className='text-[#00204a] text-xl font-semibold mb-0'>James Smith</h3>
                                    <div className="flex mb-2">
                                        <p className='text-gray-500 text-sm mt-2'>Designer, Co-founder</p>
                                    </div>
                                    <p className='text-black text-sm'>“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”</p>
                                </div>
                                <div className="social mt-5">
                                    <ul className="flex justify-start items-center">
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                        <li className="mr-2 border-2 bg-[#00204a] border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </Slider>

                </div>
            </div>
        </div>
    )
}
