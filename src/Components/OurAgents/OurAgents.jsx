import { Link } from 'react-router-dom'
import person1 from '../../assets/images/person_1-min.jpg'
import person2 from '../../assets/images/person_2-min.jpg'
import person3 from '../../assets/images/person_3-min.jpg'

export default function OurAgents() {
    return (
        <div className='relative py-10 bg-[#F8F9FA] font-["Work_Sans"]'>
            <h2 className="text-[#00204a] text-center font-medium text-3xl pt-10 mb-3">Our Agents</h2>
            <p className='text-center max-w-[650px] text-sm mx-auto text-gray-500 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam enim pariatur similique debitis vel nisi qui reprehenderit totam? Quod maiores.</p>
            <div className="w-[90vw] mx-auto mt-20 mb-8">
                <div className=" flex justify-around items-center mx-auto gap-16 flex-wrap xl:flex-nowrap">
                    <div className="relative flex flex-col justify-center items-center text-center px-10 py-12 bg-white rounded-md">
                        <div className='flex flex-col absolute -top-10'>
                            <img className='w-24 rounded-full' src={person1} alt="Bg-Hero" />
                        </div>
                        <div className="mt-7">
                            <h3 className='text-center text-[#00204a] font-semibold text-xl'>John Deo </h3>
                            <p className='text-gray-500 text-sm mt-1 mb-2'>Real Estate Agent</p>
                            <p className='max-w-96 my-2 text-gray-500 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?</p>
                            <div className="social mt-5">
                                <ul className="flex justify-center items-center">
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="relative flex flex-col justify-center items-center text-center px-10 py-12 bg-white rounded-md">
                        <div className='flex flex-col absolute -top-10'>
                            <img className='w-24 rounded-full' src={person2} alt="Bg-Hero" />
                        </div>
                        <div className="mt-7">
                            <h3 className='text-center text-[#00204a] font-semibold text-xl'>Jean Smith </h3>
                            <p className='text-gray-500 text-sm mt-1 mb-2'>Real Estate Agent</p>
                            <p className='max-w-96 my-2 text-gray-500 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?</p>
                            <div className="social mt-5">
                                <ul className="flex justify-center items-center">
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="relative flex flex-col justify-center items-center text-center px-10 py-12 bg-white rounded-md">
                        <div className='flex flex-col absolute -top-10'>
                            <img className='w-24 rounded-full' src={person3} alt="Bg-Hero" />
                        </div>
                        <div className="mt-7">
                            <h3 className='text-center text-[#00204a] font-semibold text-xl'>Alicia Huston </h3>
                            <p className='text-gray-500 text-sm mt-1 mb-2'>Real Estate Agent</p>
                            <p className='max-w-96 my-2 text-gray-500 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere officiis inventore cumque tenetur laboriosam, minus culpa doloremque odio, neque molestias?</p>
                            <div className="social mt-5">
                                <ul className="flex justify-center items-center">
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
                                    <li className="mr-2 bg-[#00204a] border-2 border-[#00204a] rounded-full p-2 hover:bg-white hover:text-[#00204a] hover:border-2 hover:border-[#00204a] hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-white group-hover:text-[#00204a] p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
