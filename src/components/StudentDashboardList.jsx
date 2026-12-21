import React, { useContext } from 'react'
import '../style/StudentDashboardList.css'
import { Studentcontext } from '../context/Usercontext'

const StudentDashboardList = () => {

    const { state } = useContext(Studentcontext);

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
                        {
                            state.map((student) => {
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
                                    <td>{student.totalFees - student.initialPayment}</td>
                                    <td>
                                        <p>{student.status}</p>
                                    </td>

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