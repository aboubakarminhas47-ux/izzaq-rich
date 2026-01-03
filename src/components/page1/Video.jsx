import React from 'react'
import TextVideo from './TextVideo'

const Video = () => {
  return (
    <div className='w-full h-full'>
        <video className='w-full h-full object-cover relative '
    loop muted autoPlay src="https://videodelivery.net/34d93a4fe6f6c00b5a843934a179ec96/manifest/video.m3u8?clientBandwidthHint=8"></video>
    <TextVideo />
    </div>
  )
}

export default Video