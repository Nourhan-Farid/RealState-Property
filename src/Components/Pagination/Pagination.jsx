import React from 'react'

export default function Pagination() {
    return (
        <div className='flex justify-start md:mx-20 justify-items-center mb-10 max-w-[1200px]'>
            <div className="items-start mt-3 ms-10">
                <p>Pagination (<span className='text-[#00204a] font-bold'>1</span> of <span className='text-[#00204a] font-bold'>10</span>) </p>
            </div>
            <div className="items-center mx-auto ">
                <input
                    className="w-12 h-12 p-0 mr-2 btn btn-circle"
                    type="radio"
                    name="options"
                    aria-label="1"
                    checked={"checked"}
                />
                <input className="w-12 h-12 p-0 mr-2 btn btn-circle " type="radio" name="options" aria-label="2" />
                <input className="w-12 h-12 p-0 mr-2 btn btn-circle" type="radio" name="options" aria-label="3" />
                <input className="w-12 h-12 p-0 btn btn-circle" type="radio" name="options" aria-label="4" />
            </div>
        </div>
    )
}
