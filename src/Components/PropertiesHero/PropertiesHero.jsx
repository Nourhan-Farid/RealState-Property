import bgHero1 from '../../assets/images/hero_bg_1.jpg';


export default function PropertiesHero() {
    return (
        <div>
            <div className='h-[70vh] relative overflow-hidden'>
                <div className="w-full h-full bg-opacity-40 absolute  z-[40] bg-slate-950"></div>
                <img className='min-h-full w-full bg-top  ' src={bgHero1} alt="Bg-Hero" />
            </div>
        </div>
    )
}
