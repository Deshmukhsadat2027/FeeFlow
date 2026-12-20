import React from 'react'
import '../style/Heading.css'

const Heading = () => {
  return (
    <>
    <div className='page_heading'>
        <div className='heading_left'>
            <p>Dashboard</p>
            <p>Welcome back! Here's your fees overview</p>    
        </div>

        <div className='heading_right'>
            <button className='heading_btn'><i className="fa-solid fa-plus"></i> ADD STUDENT</button>
        </div>
    </div>
    </>
  )
}

export default Heading