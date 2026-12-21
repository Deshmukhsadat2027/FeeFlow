import React, { useContext } from 'react'
import '../style/StudentDashboardList.css'
import { Studentcontext } from '../context/Usercontext'

const Studentlist = () => {

    const { state, dispatch } = useContext(Studentcontext);

    function handleEdit(student){
        // setstudentName(student.name);
        // setEmail(student.email);
        // setPhone(student.phone);
        // settotalFees(student.totalFees);
        // setinitialPayment(student.initialPayment);
        // setnextPaymentDate(student.nextPaymentDate);
        // setCourse(student.course);
    }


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

                            {
                                state.map((student) => {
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
                                        <td>{student.totalFees - student.initialPayment}</td>
                                        <td>
                                            <p>{student.status}</p>
                                        </td>
                                        <td>
                                            <div className='actions'>
                                                <div className='edit' onClick={()=>handleEdit(student)}>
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