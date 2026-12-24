import React, { useContext, useEffect } from 'react'
import '../style/StudentDashboardList.css'
import { Studentcontext } from '../context/Usercontext'

const StudentDashboardList = ({ filter, setdeploye }) => {

    const { state } = useContext(Studentcontext);


    const filterStudent = state.filter((student) => {
        if (filter == "All") {
            return true
        } else if (filter == "Paid") {
            return student.status == "Completed"
        } else if (filter == "Unpaid") {
            return student.status != "Completed"
        } else if (filter == false) {
            return true
        }
    })

    const displayStudent = filter === false ? filterStudent.slice(0, 5) : filterStudent

    useEffect(() => {
        setdeploye(displayStudent.length);
    }, [displayStudent.length, setdeploye]);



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
                            <td>Next Payment Date</td>
                            <td>Status</td>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            displayStudent.map((student) => {
                                return (<tr key={student.id} >
                                    <td>
                                        <div className='tablelist'>
                                            <div className='studentavtar'>
                                                <span>{student.name.slice(0, 2)}</span>
                                            </div>

                                            <div className='tablelistdata'>
                                                <p>{student.name}</p>
                                                <p>{student.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {student.course}
                                    </td>
                                    <td>{student.totalFees}</td>
                                    <td>{student.initialPayment}</td>
                                    <td>{student.remainingPayment}</td>
                                    <td id='date'>{student.nextPaymentDate}</td>
                                    <td><p>{student.status}</p></td>

                                </tr>)


                            })
                        }

                    </tbody>

                </table>


            </div>
        </>
    )
}

export default StudentDashboardList