import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Menu_Dashboard from './pages/Menu_Dashboard'
import Menu_Student from './pages/Menu_Student'
import Menu_Payment from './pages/Menu_Payment'
import '../src/App.css'
import Usercontext, { Studentcontext } from './context/Usercontext'

const App = () => {

  
  return (


    <BrowserRouter>
      <Usercontext>

        <div className='Dashboardmaincontainer'>

          <div className='Dashboardmaincontainer_Sidebar'>
            <Sidebar />
          </div>
          <div className='Dashboardmaincontainer_Navbar'>
            <Navbar />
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