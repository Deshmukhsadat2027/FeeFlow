import React from 'react'
import '../style/StudentDashboardList.css'

const Studentlist = () => {
    return (
        <>
            <div className='studenttablecontainer'>
                <div className='studenttable'>
                    <table>
                        <thead>
                            <tr>
                                <td>Student</td>
                                <td>Course</td>
                                <td>Total Fees</td>
                                <td>Paid</td>
                                <td>Pending</td>
                                <td>Status</td>
                                <td>Action</td>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>
                                    <div className='tablelist'>
                                        <div className='studentavtar'>
                                            <span>RK</span>
                                        </div>

                                        <div className='tablelistdata'>
                                            <p>Rahul Kumar</p>
                                            <p>rahul@gmail.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    MERN STACK
                                </td>
                                <td>$50,0000</td>
                                <td>$50,500</td>
                                <td>$0</td>
                                <td>
                                    <p>PAID</p>
                                </td>
                                <td>
                                    <div className='actions'>
                                        <div className='edit'>
                                            <i className="fa-solid fa-pen"></i>
                                        </div>

                                        <div className='edit'>
                                            <i className="fa-solid fa-xmark"></i>
                                        </div>
                                    </div>
                                </td>
                            </tr>


                            <tr>
                                <td>
                                    <div className='tablelist'>
                                        <div className='studentavtar'>
                                            <span>SD</span>
                                        </div>

                                        <div className='tablelistdata'>
                                            <p>Deshmukh Sadat</p>
                                            <p>sadat@gmail.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    JAVA
                                </td>
                                <td>$40,0000</td>
                                <td>$30,500</td>
                                <td>$10,000</td>
                                <td>
                                    <p>PARTIAL</p>
                                </td>
                                <td>
                                    <div className='actions'>
                                        <div className='edit'>
                                            <i className="fa-solid fa-pen"></i>
                                        </div>

                                        <div className='edit'>
                                            <i className="fa-solid fa-xmark"></i>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className='tablelist'>
                                        <div className='studentavtar'>
                                            <span>SD</span>
                                        </div>

                                        <div className='tablelistdata'>
                                            <p>Deshmukh Sadat</p>
                                            <p>sadat@gmail.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    JAVA
                                </td>
                                <td>$40,0000</td>
                                <td>$30,500</td>
                                <td>$10,000</td>
                                <td>
                                    <p>PARTIAL</p>
                                </td>
                                <td>
                                    <div className='actions'>
                                        <div className='edit'>
                                            <i className="fa-solid fa-pen"></i>
                                        </div>

                                        <div className='edit'>
                                            <i className="fa-solid fa-xmark"></i>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div className='tablelist'>
                                        <div className='studentavtar'>
                                            <span>SD</span>
                                        </div>

                                        <div className='tablelistdata'>
                                            <p>Deshmukh Sadat</p>
                                            <p>sadat@gmail.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    JAVA
                                </td>
                                <td>$40,0000</td>
                                <td>$30,500</td>
                                <td>$10,000</td>
                                <td>
                                    <p>PARTIAL</p>
                                </td>
                                <td>
                                    <div className='actions'>
                                        <div className='edit'>
                                            <i className="fa-solid fa-pen"></i>
                                        </div>

                                        <div className='edit'>
                                            <i className="fa-solid fa-xmark"></i>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>
            </div>

        </>
    )
}

export default Studentlist