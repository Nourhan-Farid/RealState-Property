import img1 from '../../assets/images/img_1.jpg'
import img2 from '../../assets/images/img_2.jpg'
import img3 from '../../assets/images/img_3.jpg'
import img4 from '../../assets/images/img_4.jpg'
import img5 from '../../assets/images/img_5.jpg'
import img6 from '../../assets/images/img_6.jpg'
import img7 from '../../assets/images/img_7.jpg'
import img8 from '../../assets/images/img_8.jpg'

export default function PropertiesGrid() {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 mx-5 xl:mx-20 mb-10'>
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
        </div>
    )
}
