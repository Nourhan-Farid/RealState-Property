import Aos from 'aos';
import { useEffect } from 'react'
import CounterUp from 'react-countup'


export default function CountUp() {
    useEffect(() => {
        Aos.init();
    }, [])

    return (
        <div className=''>
            <div className="flex font-['Work_Sans'] justify-center justify-items-center items-center mx-auto mt-16 py-5 flex-wrap md:flex-nowrap md:min-w-[700px] xl:min-w-[850px] lg:max-w-[900px] gap-y-8">
                <div className="flex justify-around justify-items-center w-full m-0 gap-0">
                    <div data-aos="fade-up" data-aos-delay="300" data-aos-once="true">
                        <h2 className='text-[#00204a] font-bold text-4xl'>
                            <CounterUp start={1000} end={3298} duration={3} />
                        </h2>
                        <p className='text-gray-500 text-sm'># of Buy Properties</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="400" data-aos-once="true">
                        <h2 className='text-[#00204a] font-bold text-4xl'>
                            <CounterUp start={800} end={2181} duration={3} />
                        </h2>
                        <p className='text-gray-500 text-sm'># of Sell Properties</p>
                    </div>
                </div>
                <div className="flex justify-around justify-items-center w-full me-16 md:me-0 gap-0">
                    <div data-aos="fade-up" data-aos-delay="500" data-aos-once="true">
                        <h2 className='text-[#00204a] font-bold text-4xl'>
                            <CounterUp start={6000} end={9316} duration={3} />
                        </h2>
                        <p className='text-gray-500 text-sm'># of All Properties</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="600" data-aos-once="true">
                        <h2 className='text-[#00204a] font-bold text-4xl'>
                            <CounterUp start={4000} end={7191} duration={3} />
                        </h2>
                        <p className='text-gray-500 text-sm'># of Agents</p>
                    </div>
                </div>


            </div>
        </div>
    )
}
