import React from 'react'

const Header = () => {
    return (
        <div>
            <div  className='bg-white text-black grid grid-cols-2 p-4 gap-1 border-b-1 border-white/10 '>
               <a href="/" className='flex flex-row gap-2'>
                <h1 className='text-2xl text-center my-auto font1 font-bold'>
                    Railways-IRCTC
                </h1>
               </a>
                <div className=' text-black px-1 py-1  flex flex-row gap-2 my-auto  font-light'>
                    <a className='text-black rounded-lg hover:bg-gray-400/20 py-2 px-2' href=""> Live Running</a>
                        <a className='text-black rounded-lg hover:bg-gray-400/20 py-2 px-2' href="">Live Station</a>
                          <a className='text-black rounded-lg hover:bg-gray-400/20 py-2 px-2' href="">Train Info</a>
                              <a className='text-black rounded-lg hover:bg-gray-400/20 py-2 px-2' href="https://www.irctc.co.in/nget/train-search">Irctc Website</a>
                                 <a className='text-black rounded-lg hover:bg-gray-400/20 py-2 px-2' href="https://www.indianrail.gov.in/enquiry/StaticPages/StaticEnquiry.jsp?StaticPage=index.html">Indian Railways</a>
                </div>
           
            </div>

          
        </div>
    )
}

export default Header
