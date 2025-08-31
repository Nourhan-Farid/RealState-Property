import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <div className='pt-5 z-[60] absolute w-screen mx-auto'>
            <div className="navbar bg-teal-900 text-white py-3 rounded-xl w-[88vw] mx-auto">
                <div className="flex-1">
                    <Link to={"/"} className="btn btn-ghost text-xl text-slate-300 hover:text-white">Property</Link>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-2 text-white font-semibold hidden lg:flex ">
                        <li className='text-slate-400 hover:text-white active:text-white'><NavLink to={"/"}>Home</NavLink></li>
                        <li className='dropdown dropdown-hover active:bg-transparent text-slate-400 hover:text-white active:text-white flex justify-between justify-items-center'>
                            <span><NavLink to={"/properties"}>Properties </NavLink><i className="fa-solid fa-caret-down mt-0.5" /></span>

                            <ul tabIndex={0} className="dropdown-content menu bg-base-100 mt-9 z-[1] w-44 p-2 shadow text-[#00204a] hover:text-[#00204a] active:text-[#00204a]">
                                <li><Link to={'/properties'} className="text-[#00204a] font-semibold hover:text-[#00204a]">Buy property</Link></li>
                                <li><Link to={'/properties'} className="text-[#00204a] font-semibold hover:text-[#00204a]">Sell property</Link></li>
                                <li className='group'><Link to={'/properties'} className="text-[#00204a] font-semibold hover:text-[#00204a] group dropdown dropdown-hover flex justify-between justify-items-center">Dropdown <i className="fa-solid fa-caret-right mt-0.5" /></Link>

                                    <ul className='hidden group-hover:block dropdown-content menu bg-base-100 z-[1] w-40 p-2 shadow left-36 mt-0.5'>
                                        <li><Link to={'/properties'} className="text-[#00204a] font-semibold hover:text-[#00204a]">Sub Menu One</Link></li>
                                        <li><Link to={'/properties'} className="text-[#00204a] font-semibold hover:text-[#00204a]">Sub Menu Two</Link></li>
                                        <li><Link to={'/properties'} className="text-[#00204a] font-semibold hover:text-[#00204a]">Sub Menu Three</Link></li>
                                    </ul>

                                </li>
                            </ul>
                        </li>
                        <li className='text-slate-400 hover:text-white active:text-white'><NavLink to={"/services"}>Services</NavLink></li>
                        <li className='text-slate-400 hover:text-white active:text-white'><NavLink to={"/about"}>About</NavLink></li>
                        <li className='text-slate-400 hover:text-white active:text-white'><NavLink to={"/contactUs"}>Contact Us</NavLink></li>
                    </ul>

                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <i className="fa-solid fa-bars text-2xl" />
                        </div>
                        <ul className="menu dropdown-content bg-base-300 rounded-box w-56">
                            <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]" to={"/"}>Home</Link></li>
                            <li>
                                <details >
                                    <summary className="text-[#00204a] font-semibold hover:text-[#00204a]">Properties</summary>
                                    <ul>
                                        <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]">Buy property</Link></li>
                                        <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]">Sell property</Link></li>
                                        <li>
                                            <details >
                                                <summary className="text-[#00204a] font-semibold hover:text-[#00204a]">dropdown</summary>
                                                <ul>
                                                    <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]">Buy property</Link></li>
                                                    <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]">Sell property</Link></li>
                                                </ul>
                                            </details>
                                        </li>
                                    </ul>
                                </details>
                            </li>
                            <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]" to={"/services"}>Services</Link></li>
                            <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]" to={"/about"}>About</Link></li>
                            <li><Link className="text-[#00204a] font-semibold hover:text-[#00204a]" to={"/contactUs"}>Contact Us</Link></li>
                        </ul>
                    </div>

                </div>
            </div>
        </div>
    )
}
