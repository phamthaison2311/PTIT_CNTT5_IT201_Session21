import React from 'react'

export default function Ex5_SS21() {
  return (
    <div className='m-5 p-10 bg-blue-100 w-[500px] h-[500px] rounded-[10px]'>
      <div className='relative bg-blue-200 h-full'>
        <p className='text-blue-400 p-10'>Relative parent</p>
        <div className='absolute bottom-0 left-0 py-3 px-4 text-white w-[150px] h-[50px] bg-blue-700 rounded-[10px]'>
            Absolute chiild
        </div>
      </div>
    </div>
  )
}
