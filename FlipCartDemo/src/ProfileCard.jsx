import React from 'react'
import { FaInstagram } from "react-icons/fa6";
import { CiTwitter } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";


function ProfileCard() {
  return (
    <div className='w-screen h-screen bg-gradient-to-b from-pink-900 via-purple-900 to-blue-900 '>
      <div className='w-screen h-screen flex flex-col justify-center items-center gap-20 bg-transparent bg-gradient-to-b from-black/20 to-black/20'>
        <div className='text-white text-[13px] tracking-widest'>DAILY UI 006</div>
        <div className='text-white text-2xl'>⚽Learning React</div>
        <div className='relative inline-block group'>
          <div className='absolute inset-0 bg-gradient-to-r  from-teal-400 via-teal-500 to-teal-700 rounded-2xl opacity-55 blur-2xl transition-opacity duration-1000 z-0 animate-tilt group-hover:opacity-100 gropu-hover:duration-200'></div>
          <div className='w-[600px] h-56 bg-gray-200 z-10 relative'
          style={{
            borderTopLeftRadius: '120px',
            borderBottomLeftRadius: '120px',
            borderTopRightRadius: '32px',
            borderBottomRightRadius: '32px'
          }}   >
          <div className='flex flex-row '>
            <div className='m-3 flex flex-row  '>
              <img src="https://imgs.search.brave.com/NPJXKHJtDoaiU7Nw81L7lUMZhxf9WAjhvphBeaYypvQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bGF6eXNob3AuY29t/L2ZpbGVzLzliMGQ4/YmRlLTM0YzAtNDYw/YS1iMTMxLWU3YTg3/YjFlMDU0My9wcm9k/dWN0LzhkNzBiMzdi/MTAzZjBkMGQ1MGVh/OTRmNjkyZmYzZTQz/LmpwZWc_eC1vc3Mt/cHJvY2Vzcz1zdHls/ZS90aHVtYg" alt=""
                className='w-50 h-50 rounded-full object-cover shadow-lg shadow-black '
              />
              <div className="relative w-32 h-32">
                <div className="absolute top-5 left-2  text-pink-600 border-pink-600 border-2 rounded-full p-1  transform -translate-x-1/2">
                  <FaInstagram className="text-2xl" />
                </div>
                <div className="absolute top-20 left-1 text-green-600 border-green-600 border-2 rounded-full p-1 transform -translate-y-1/2">
                  <FaWhatsapp className="text-2xl" />
                </div>
                <div className="absolute top-38 left-1 text-blue-900 border-blue-900 border-2 rounded-full p-1 transform -translate-x-1/2">
                  <FaFacebook className="text-2xl" />
                </div>
                <div className="absolute top-32 left-1 text-blue-600 border-blue-600 border-2 rounded-full p-1 transform -translate-y-1/2">
                  <CiTwitter className="text-2xl" />
                </div>
              </div>

            </div>
            <div className='flex flex-col gap-0.5 justify-center items-center mr-20'>
              <div className='text-3xl mt-5 font-medium text-blue-900'>Vibhor <span className='font-bold'>Sharma</span> </div>
              <div className='font-light text-blue-900'>React learner</div>
              <div className='w-[150px] text-center font-medium text-blue-900'>'Consistency is the key  for winning" </div>
              <div className='flex gap-3 mt-3'>
                <div className='text-white text-lg w-26 text-center bg-gradient-to-r  from-blue-700 via-blue-800 to-blue-900 p-2 rounded-3xl'>Follow</div>
                <div className='text-white text-lg w-26 text-center bg-gradient-to-r  from-green-700 via-green-800 to-green-900 p-2 rounded-3xl'>Like</div>
              </div>
              
            </div>
          </div>

        </div>
        </div>
        <div className='text-white text-2xl'>PROFILE</div>
      </div>
    </div >
  )
}

export default ProfileCard