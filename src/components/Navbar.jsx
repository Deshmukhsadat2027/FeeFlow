import React from 'react'
import '../style/Navbar.css'

const Navbar = ({ handBurger, sethandBurger }) => {

    function handBurgerHandler() {
        sethandBurger(!handBurger);
    }

    return (
        <>
            <header className='navbar'>
                <div className='navbarleft'>
                    <div id='handBurger' onClick={() => { handBurgerHandler() }}>
                        <i className="fa-solid fa-bars" ></i>
                    </div>
                    <div className='navbar_search'>
                        <div className='searchnavbar'>
                            <span id='searchnavbar'>⌕</span>
                        </div>
                        <input id='Navbarinput' type="text" placeholder='Search Anything....' />
                    </div>
                </div>


                <div className='navbar_right'>
                    <button className='notification_icon'>♧</button>

                    <div className='navbar_user'>
                        <div className='navbar_useravtar'>SA</div>
                        <div className='navbar_details'>
                            <p>SADAT</p>
                            <p>Admin</p>
                        </div>
                    </div>
                </div>

            </header>
        </>
    )
}

export default Navbar