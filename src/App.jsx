import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Menu_Dashboard from './pages/Menu_Dashboard'
import Menu_Student from './pages/Menu_Student'
import Menu_Payment from './pages/Menu_Payment'
import '../src/App.css'
import Usercontext, { Studentcontext } from './context/Usercontext'

const App = () => {
  const [handBurger, sethandBurger] = useState(false);

  return (


    <BrowserRouter>
      <Usercontext>

        <div className='Dashboardmaincontainer'>

          <div className={`Dashboardmaincontainer_Sidebar ${handBurger ? "sidebar_open" : ""}`}>
            <Sidebar handBurger={handBurger} sethandBurger={sethandBurger} />
          </div>
          <div className='Dashboardmaincontainer_Navbar'>
            <Navbar handBurger={handBurger} sethandBurger={sethandBurger}  />
          </div>

          <div>
            <Routes>
              <Route path='/' element={<Menu_Dashboard />} />
              <Route path='/Student' element={<Menu_Student />} />
              <Route path='/Payment' element={<Menu_Payment />} />
            </Routes>

          </div>

        </div>
      </Usercontext>



    </BrowserRouter>
  )
}

export default App