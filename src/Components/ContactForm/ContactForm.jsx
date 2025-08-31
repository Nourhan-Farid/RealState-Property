

export default function ContactForm() {
    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-3 grid-rows-1 gap-1 py-16 mx-5 lg:mx-20">
                <div className="ContentInfo">
                    <div className="flex group mb-5">
                        <div className="icon flex items-center justify-center w-12 h-12 border rounded-full bg-[#00204a] text-white">
                            <i className="fa-solid fa-location-dot"></i>
                        </div>
                        <div className="ms-5 text-left">
                            <h4 className="text-lg text-[#00204a] font-semibold">Location:</h4>
                            <p className="text-gray-500 max-w-[300px] md:max-w-none text-sm">43 Raymouth Rd. Baltemoer,
                                London 3910</p>
                        </div>
                    </div>
                    <div className="flex group mb-5">
                        <div className="icon flex items-center justify-center w-12 h-12 border rounded-full bg-[#00204a] text-white">
                            <i className="fa-solid fa-clock"></i>
                        </div>
                        <div className="ms-5 text-left">
                            <h4 className="text-lg text-[#00204a] font-semibold">Open Hours:</h4>
                            <p className="text-gray-500 max-w-[300px] md:max-w-none text-sm">Sunday-Friday:
                                11:00 AM - 2300 PM </p>
                        </div>
                    </div>
                    <div className="flex group mb-5">
                        <div className="icon flex items-center justify-center w-12 h-12 border rounded-full bg-[#00204a] text-white">
                            <i className="fa-solid fa-envelope"></i>
                        </div>
                        <div className="ms-5 text-left">
                            <h4 className="text-lg text-[#00204a] font-semibold">Email:</h4>
                            <p className="text-gray-500 max-w-[300px] md:max-w-none text-sm">info@Untree.co</p>
                        </div>
                    </div>
                    <div className="flex group mb-5">
                        <div className="icon flex items-center justify-center w-12 h-12 border rounded-full bg-[#00204a] text-white">
                            <i className="fa-solid fa-phone"></i>
                        </div>
                        <div className="ms-5 text-left">
                            <h4 className="text-lg text-[#00204a] font-semibold">Call:</h4>
                            <p className="text-gray-500 max-w-[300px] md:max-w-none text-sm">+1 1234 55488 55</p>
                        </div>
                    </div>
                </div>
                <div className="col-span-2 ">
                    <div className="flex justify-center justify-items-center w-full gap-3">
                        <div className="w-[50%]">
                            <input type="text" className="input validator border-2 border-[#e3e4e4] rounded-lg w-full" required placeholder="Username"
                                pattern="[A-Za-z][A-Za-z0-9\-]*" minlength="3" maxlength="30" title="Only letters, numbers or dash" />

                        </div>
                        <div className="w-[50%]">
                            <input className="input validator border-2 border-[#e3e4e4] rounded-lg w-full" type="email" required placeholder="Email" />

                        </div>

                    </div>
                    <input type="text" placeholder="Subject" className="input input-md my-4 border-2 border-[#e3e4e4] w-full" />
                    <textarea placeholder="Message" rows={5} className="textarea textarea-xl mb-5 border-2 border-[#e3e4e4] w-full"></textarea>
                    <button className="bg-teal-900 text-lg text-white font-medium rounded-full mb-0 h-12 w-40 hover:-translate-y-0.5 hover:transition-all active:translate-y-0.5 active:transition-all focus:ring-zinc-500/50 focus:ring-4">Send message</button>
                </div>
            </div>
        </div>
    )
}
