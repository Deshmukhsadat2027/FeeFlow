import React from 'react'
import '../style/StudentDashboardList.css'

const StudentDashboardList = () => {
    return (
        <>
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

                        </tr>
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

                        </tr>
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

                        </tr>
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

                        </tr>
                    </tbody>

                </table>


            </div>
        </>
    )
}

export default StudentDashboardList