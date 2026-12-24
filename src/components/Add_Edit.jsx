import React, { useContext, useEffect, useState } from 'react'
import '../style/Add_Edit.css'
import { Studentcontext } from '../context/Usercontext';
import SubmitFunction from '../functions/SubmitFunction';
import ClearFunction from '../functions/ClearFunction';


const Add_Edit = ({ selectStudent, isEdit, setisEdit }) => {

    const { dispatch } = useContext(Studentcontext);


    const [studentName, setstudentName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [totalFees, settotalFees] = useState("");
    const [initialPayment, setinitialPayment] = useState("");
    const [course, setCourse] = useState("");
    const [nextPaymentDate, setnextPaymentDate] = useState("");




    useEffect(() => {
        if (isEdit == true && selectStudent !== null) {
            setstudentName(selectStudent.name);
            setEmail(selectStudent.email);
            setPhone(selectStudent.phone);
            settotalFees(selectStudent.totalFees);
            setinitialPayment(selectStudent.initialPayment);
            setnextPaymentDate(selectStudent.nextPaymentDate || "");
            setCourse(selectStudent.course);
        }

    }, [isEdit, selectStudent]);


    useEffect(() => {
        if (location.hash === "#studentAdd") {
            document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
        }
    }, [location])


    return (
        <>
            <form onSubmit={(e) => {
                SubmitFunction(
                    e,
                    isEdit,
                    selectStudent,
                    dispatch,
                    studentName,
                    email,
                    phone,
                    course,
                    totalFees,
                    initialPayment,
                    nextPaymentDate,
                    setstudentName,
                    setEmail,
                    setPhone,
                    settotalFees,
                    setinitialPayment,
                    setnextPaymentDate,
                    setCourse,
                    setisEdit
                );

            }}>

                <div className='addeditcontainer' id='studentAdd'>
                    <div className='add_edit'>
                        <div className='addheading'>
                            <h3>Add / Edit Student</h3>
                            <p>Enter Student Information</p>
                        </div>

                        <div className='addbody'>
                            <div className='form_group'>
                                <label>Student Name</label>
                                <input value={studentName || ""} onChange={(e) => { setstudentName(e.target.value) }} type="text" placeholder='Enter Your Full Name' />
                            </div>

                            <div className='form_group'>
                                <label>Email Address</label>
                                <input value={email || ""} onChange={(e) => { setEmail(e.target.value) }} type="text" placeholder='Enter Email' />
                            </div>

                            <div className='form_group'>
                                <label>Phone Number</label>
                                <input value={phone || ""} onChange={(e) => { setPhone(e.target.value) }} type="text" placeholder='Enter Phone Number' />
                            </div>

                            <div className='form_group'>
                                <label>Total Fees</label>
                                <input value={totalFees ?? ""} onChange={(e) => { settotalFees(e.target.value) }} type="text" placeholder='Enter Total Fees' />
                            </div>
                            <div className='form_group'>
                                <label>Initial Paid Amount</label>
                                <input value={initialPayment ?? ""} onChange={(e) => { setinitialPayment(e.target.value) }} type="number" placeholder='Enter Initial Payment' />
                            </div>

                            <div className='form_group'>
                                <label>Course</label>
                                <br />
                                <select value={course || ""} onChange={(e) => { setCourse(e.target.value) }}>
                                    <option value="">Select Option</option>
                                    <option value="Java">JAVA</option>
                                    <option value="MERN">MERN</option>
                                    <option value="DSA">DSA</option>
                                    <option value="Python">PYTHON</option>
                                    <option value="React">React</option>
                                </select>
                            </div>


                            <div className='form_group'>
                                <label>Next Payment Date </label>
                                <input value={nextPaymentDate || ""} onChange={(e) => { setnextPaymentDate(e.target.value) }} type="date" />
                            </div>
                            <div className='addfooter'>
                                <div className='addfooterbtn'>
                                    <div>
                                        <button className='addfooterclear' type='button' onClick={() => ClearFunction(
                                            setstudentName,
                                            setEmail,
                                            setPhone,
                                            settotalFees,
                                            setinitialPayment,
                                            setnextPaymentDate,
                                            setCourse,
                                            setisEdit)}>Clear</button>
                                    </div>
                                    <div>
                                        <button type='submit' className='addfooteraddstudent' >{isEdit == true ? "Update Student" : "Add Student"}</button>
                                    </div>

                                </div>

                            </div>
                        </div>



                    </div>
                </div>

            </form>


        </>
    )
}

export default Add_Edit