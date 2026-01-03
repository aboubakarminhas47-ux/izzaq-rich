import React from 'react'

const TextVideo = () => {
  return (
     <div className='h-full w-full absolute top-0 left-0  flex flex-col '>
    <div className="navbar flex items-center justify-between px-[3vw] py-[2vw]">
        <div>
            <h2 className='text-[1.2vw]'>Menu</h2>
        </div>
        <div className='flex gap-5'>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.4106 12.8548C16.0737 11.9818 17.2105 10.238 17.2105 8.225C17.2105 5.33938 14.8776 3 12 3C9.12237 3 6.78947 5.33938 6.78947 8.225C6.78947 10.238 7.92632 11.9818 9.58942 12.8548C5.79 13.9677 3 17.6343 3 22H21C21 17.6343 18.21 13.9677 14.4106 12.8548ZM7.73684 8.225C7.73684 5.86757 9.64911 3.95 12 3.95C14.3509 3.95 16.2632 5.86757 16.2632 8.225C16.2632 10.5824 14.3509 12.5 12 12.5C9.64911 12.5 7.73684 10.5824 7.73684 8.225ZM12 13.45C16.1376 13.45 19.5567 16.7812 20.0034 21.05H3.99663C4.44332 16.7812 7.86237 13.45 12 13.45Z" fill="currentColor" stroke="currentColor" stroke-width="0.5"></path>
</svg>
  <a href="/">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 6.6H15V4.8C15 3.81 14.1 3 13 3H11C9.9 3 9 3.81 9 4.8V6.6H4V21H20V6.6ZM19 20.1H5V7.5H19V20.1ZM10 4.8C10 4.30365 10.4485 3.9 11 3.9H13C13.5515 3.9 14 4.30365 14 4.8V6.6H10V4.8Z" fill="currentColor" stroke="currentColor" stroke-width="0.5"></path>
</svg>
  </a>
        </div>
    </div>
    <div className="text-hero  flex flex-col items-center justify-center text-center absolute top-[37%] left-[19%]">
        <h1 className='text-[8.2vw] font-[font3] tracking-[2vw] font-thin '>IZAAK RICH</h1>
        <h2 className='text-[3vw] font-[font1] pt-[2vw]'>The Art of Wine Glass</h2>
        <div className='flex gap-[1vw]'>
          <button className='text-[1.3vw] border px-[2.5vw] hover:bg-[#FFFFFF] hover:text-[#C07550] text-center py-[0.5vw] rounded-full mt-[1.8vw]'
        ><a href="/">our glass</a></button>
        <button className='text-[1.3vw] border px-[2.5vw] hover:bg-[#FFFFFF] hover:text-[#C07550] text-center py-[0.5vw] rounded-full mt-[1.8vw]'
        ><a href="/">About us</a></button>
        </div>
    </div>
    </div>
  )
}

export default TextVideo