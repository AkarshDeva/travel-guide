import React from 'react'

function layout({children,info}) {
  return (
    <div className='flex mt-2.5 w-[50%]'>
        {children}
        {info}
        
    </div>
  )
}

export default layout