import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <div className='relative py-10 bg-[#F2F3F6] font-["Work_Sans"]'>
      <div className="flex justify-start md:justify-around mx-auto items-start my-7 flex-wrap w-[88vw] gap-5 md:gap-0">
        <div className="contact mx-5">
          <h4 className=' text-[#00204a] font-bold uppercase text-sm'>Contact</h4>
          <p className="py-3 text-gray-500 text-sm font-medium">43 Raymouth Rd. Baltemoer, London 3910</p>
          <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>+1(123)-456-7890</Link>
          <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>+1(123)-456-7890</Link>
          <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>info@mydomain.com</Link>
        </div>
        <div className="sources mx-5 flex flex-col ">
          <h4 className='text-[#00204a] font-bold uppercase text-sm'>Sources</h4>
          <div className="flex me-10 justify-start lg:justify-between items-start lg:items-center gap-x-16">
            <div className="py-3">
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>About us</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Services</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Vision</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Mission</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Terms</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Privacy</Link>
            </div>
            <div className="py-3">
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Partners</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Business</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Careers</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Blog</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>FAQ</Link>
              <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Creative</Link>
            </div>
          </div>
        </div>
        <div className="Links mx-5">
          <h4 className='text-[#00204a] font-bold uppercase text-sm'>Links</h4>
          <div className="py-3">
            <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Our Vision</Link>
            <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>About us</Link>
            <Link className='py-1 text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200 block font-medium'>Contact us</Link>
          </div>
          <div className="social">
            <ul className="flex">
              <li className="mr-2 bg-[#c3c3c3] rounded-full p-2 hover:bg-[#00204a] hover:text-white hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-gray-700 group-hover:text-white p-1 hover:transition-all'><i className="fa-brands fa-instagram" /></Link></li>
              <li className="mr-2 bg-[#c3c3c3] rounded-full p-2 hover:bg-[#00204a] hover:text-white hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-gray-700 group-hover:text-white p-1 hover:transition-all'><i className="fa-brands fa-twitter" /></Link></li>
              <li className="mr-2 bg-[#c3c3c3] rounded-full p-2 hover:bg-[#00204a] hover:text-white hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-gray-700 group-hover:text-white py-1 px-1.5 hover:transition-all'><i className="fa-brands fa-facebook-f" /></Link></li>
              <li className="mr-2 bg-[#c3c3c3] rounded-full p-2 hover:bg-[#00204a] hover:text-white hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-gray-700 group-hover:text-white p-1 hover:transition-all'><i className="fa-brands fa-linkedin-in" /></Link></li>
              <li className="mr-2 bg-[#c3c3c3] rounded-full p-2 hover:bg-[#00204a] hover:text-white hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-gray-700 group-hover:text-white p-1 hover:transition-all'><i className="fa-brands fa-pinterest" /></Link></li>
              <li className="bg-[#c3c3c3] rounded-full p-2 hover:bg-[#00204a] hover:text-white hover:-translate-y-1 transition-all hover:transition-all active:translate-y-1 active:transition-all group"><Link className='text-gray-700 group-hover:text-white p-1 hover:transition-all'><i className="fa-brands fa-dribbble" /></Link></li>
            </ul>
          </div>
        </div>
      </div>
      <p className='text-center my-5 text-sm text-gray-500'>Copyright ©2024. All Rights Reserved. — Designed with love by <Link className='text-sm underline text-gray-500 hover:text-[#00204a] hover:no-underline hover:transition-all hover:duration-200'> Untree.co</Link></p>
      <p className='text-center text-sm text-gray-500'>Made by <Link target='_blank' to={"https://www.linkedin.com/in/nourhan-farid-4b200828b"} className='text-sm font-bold text-[#00204a] hover:no-underline hover:transition-all hover:duration-200'> Nourhan Farid</Link ></p>

    </div>
  )
}
