import React from 'react'
import scannerImg from '../../assets/scanner.jpg';

function Navbar() {
    return (
        <div className='main px-4 bg-[#1f2937] py-4 shadow-md flex justify-center'>
            {/* main content  */}
            <div className="">
                {/* react image  */}
                    <img className='w-28' src={scannerImg}
                        alt="img" />
                       
                </div>

                {/* heading  */}
                <div className="heading">
                    <span className='text-2xl text-white font-bold mt-4 pt-2'>React QR Code Generator</span>
                </div>
            </div>
        
    )
}

export default Navbar