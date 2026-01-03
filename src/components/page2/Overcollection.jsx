import React from 'react'

const Overcollection = () => {
  return (
     <div className="over-collection">
          <div className='h-[0.1vw] mt-[8vw] w-[96%] bg-[#AD4B1A]'></div>
          <h2 className='mt-[3.9vw] text-[1vw] font-[font1] uppercase pb-[2vw] text-[#AD4B1A] '>our collections</h2>
          <div className='w-[98%]  h-[35vw]'>
            <img className='w-full h-full object-cover relative img-position-[center] ' src="https://www.izaakreich.com/res/crc-3038256707/pages/images/687x687crop/it-collection-desktop.webp" alt="" />
            <div className='w-[92%]  h-[35.2vw] absolute left-[3%] top-[191%] pt-[26vw] p-4 '>
                <h3 className='text-[2vw] pl-[2vw] pb-3'>Lendin Colloection</h3>
                <li className='text-[1.2vw] list-none border w-fit px-[1.7vw] py-[0.5vw] rounded-full ml-[2vw] hover:bg-[#EBF0EB] font-[font1] hover:text-black'><a href="/">Learn more</a></li>
            </div>
             <div className='h-[0.1vw] mt-[4vw] w-[96%] bg-[#AD4B1A]'></div>
          </div>
       </div>
  )
}

export default Overcollection