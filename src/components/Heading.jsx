import React from 'react'
import '../style/Heading.css'
import { useNavigate } from 'react-router-dom'

const Heading = () => {
  const navigate = useNavigate();

  function redirectStudent() {
    navigate('/Student');
  }
  return (
    <>
      <div className='page_heading'>
        <div className='heading_left'>
          <p>Dashboard</p>
          <p>Welcome back! Here's your fees overview</p>
        </div>

        <div className='heading_right'>
          <button className='heading_btn' onClick={() => { redirectStudent() }}><i className="fa-solid fa-plus"></i> ADD STUDENT</button>
        </div>
      </div>
    </>
  )
}

export default Heading