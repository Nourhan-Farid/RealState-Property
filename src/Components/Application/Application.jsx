import { useEffect } from 'react'
import Aos from 'aos'


export default function Application() {
    useEffect(() => {
        Aos.init();
    }, [])
    return (
        <div className='relative py-16 bg-white font-["Work_Sans"] text-center mx-auto flex flex-col justify-center items-center'>
            <h3 data-aos="fade-up" data-aos-delay="300" data-aos-once="true" className="text-[#00204a] font-semibold text-3xl text-center mb-10">Be a part of our growing real state agents</h3>
            <button data-aos="fade-up" data-aos-delay="400" data-aos-once="true" className="bg-teal-900 text-lg text-white font-medium rounded-full mb-3 h-14 w-80 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all focus:ring-zinc-500/50 focus:ring-4">Apply for Real Estate agent</button>
        </div>
    )
}
