/* eslint-disable no-unused-vars */
import React from 'react'
import Slider from 'react-slick';
import bgHero1 from '../../assets/images/hero_bg_1.jpg'
import bgHero2 from '../../assets/images/hero_bg_2.jpg'
import bgHero3 from '../../assets/images/hero_bg_3.jpg'




export default function HomeSlider() {

    var settings = {
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        swipeToSlide: false
    };
    return (
        <div className="h-screen relative ">
            <div className='slider-container w-full'>
                <Slider {...settings}>
                    <div>
                        <div className="w-screen h-screen bg-opacity-40 absolute  z-[100] bg-slate-950"></div>
                        <img className='h-screen w-full bg-center ' src={bgHero1} alt="Bg-Hero" />
                    </div>
                    <div>
                        <div className="w-screen h-screen bg-opacity-40 absolute  z-[100] bg-slate-950"></div>
                        <img className='h-screen w-full bg-center ' src={bgHero2} alt="Bg-Hero" />
                    </div>
                    <div>
                        <div className="w-screen h-screen bg-opacity-40 absolute  z-[100] bg-slate-950"></div>
                        <img className='h-screen w-full bg-center ' src={bgHero3} alt="Bg-Hero" />
                    </div>

                </Slider>

            </div>
        </div>

    )
}
