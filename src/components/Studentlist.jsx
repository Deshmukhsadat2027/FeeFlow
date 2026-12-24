import React, { useContext, useEffect, useState } from 'react'
import '../style/StudentDashboardList.css'
import { Studentcontext } from '../context/Usercontext'

const Studentlist = ({ setselectStudent, setisEdit }) => {


    const { state, dispatch } = useContext(Studentcontext);

    const [filter, setfilter] = useState(false);

    function viewHandler() {
        if (filter == false) {
            setfilter("All");
        } else {
            setfilter(false);
        }
    }

    const studentFilter = state.filter((student) => {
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

    function handleEdit(student) {
        setselectStudent(student);
        setisEdit(true);
    }

    const deployeStudent = filter == false ? studentFilter.slice(0, 5) : studentFilter

    return (
        <>
            <div className='studenttablecontainer'>
                <div className='studentfeerecordheading_right'>
                    <div className='studentfeerecordheading_right_buttons'>
                        <button onClick={() => { viewHandler() }}>{filter == false ? "View More" : "View Less"}</button>
                        <button onClick={() => { setfilter("Paid") }}>Paid</button>
                        <button onClick={() => { setfilter("Unpaid") }}>Unpaid</button>
                    </div>
                </div>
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

                            {
                                deployeStudent.map((student) => {
                                    return (<tr key={student.id}>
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
                                        <td>{student.initialPayment} </td>
                                        <td>{student.remainingPayment}</td>
                                        <td>
                                            <p>{student.status}</p>
                                        </td>
                                        <td>
                                            <div className='actions'>
                                                <div className='edit' onClick={() => handleEdit(student)}>
                                                    <i className="fa-solid fa-pen"></i>
                                                </div>

                                                <div className='edit' onClick={() => { dispatch({ type: "DELETE", payload: student.id }) }}>
                                                    <i className="fa-solid fa-xmark" ></i>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>)

                                })


                            }

                        </tbody>

                    </table>
                </div>
            </div>

        </>
    )
}

export default Studentlist