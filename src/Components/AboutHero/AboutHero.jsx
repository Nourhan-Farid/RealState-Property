import bgHero3 from '../../assets/images/hero_bg_3.jpg'

export default function AboutHero() {
    return (
        <div>
            <div className='h-[70vh] relative overflow-hidden'>
                <div className="w-full h-full bg-opacity-40 absolute  z-[40] bg-slate-950"></div>
                <img className='w-full min-h-full bg-top ' src={bgHero3} alt="Bg-Hero" />
            </div>
        </div>
    )
}
