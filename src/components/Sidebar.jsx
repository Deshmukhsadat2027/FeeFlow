import React from 'react'
import '../style/Sidebar.css'
import { Link } from 'react-router-dom'

const Sidebar = ({ handBurger, sethandBurger }) => {

    function closeHandler() {
        sethandBurger(!handBurger)
    }

    return (
        <aside className='sidebar'>

            <div className='sidebarheader'>


                <div className="close">
                    <i
                        className="fa-solid fa-xmark"
                        onClick={closeHandler}
                    ></i>
                </div>
                <div className='brand'>

                    <div className='brand_icon'>
                        <p>F</p>
                    </div>

                    <div className='brand_deatils'>
                        <p>FEE FLOW</p>
                        <p>Fee Management System</p>
                    </div>



                </div>

                <div className='sidebar_menu'>

                    <div className='menu1'>
                        <p>MENU</p>
                    </div>

                    <div className='sidebar_menu_list1'>

                        <ul>
                            <li>
                                <span><i className="fa-solid fa-house"></i></span>
                                <Link to='/'>Dashboard</Link>
                            </li>

                            <li>
                                <span><i className="fa-solid fa-user-graduate"></i></span>
                                <Link to='/Student'>Student</Link>
                            </li>

                            <li>
                                <span><i className="fa-solid fa-money-bill-wave"></i></span>
                                <Link to='/Payment'>Payment</Link>
                            </li>

                            <li>
                                <span><i className="fa-solid fa-bell"></i></span>
                                <a href="">Notification</a>
                            </li>

                            <li>
                                <span><i className="fa-solid fa-chart-pie"></i></span>
                                <a href="">Reports</a>
                            </li>
                        </ul>

                    </div>

                    <div className='menu2'>
                        <p>SETTING</p>
                    </div>

                    <div className='sidebar_menu_list1'>
                        <ul>
                            <li>
                                <span><i className="fa-solid fa-gear"></i></span>
                                <a href="">Setting</a>
                            </li>

                            <li>
                                <span><i className="fa-solid fa-right-from-bracket"></i></span>
                                <a href="">Logout</a>
                            </li>
                        </ul>
                    </div>

                </div>

            </div>

            {/* <div className='sidebarfooter'>
                <span>Developed by</span>
                <p>Deshmukh Sadat</p>
            </div> */}

        </aside>
    )
}

export default Sidebar