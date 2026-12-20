import React from 'react'
import '../style/Add_Edit.css'

const Add_Edit = () => {
    return (
        <>
            <div className='addeditcontainer'>
                <div className='add_edit'>
                    <div className='addheading'>
                        <h3>Add / Edit Student</h3>
                        <p>Enter Student Information</p>
                    </div>

                    <div className='addbody'>
                        <div className='form_group'>
                            <label>Student Name</label>
                            <input type="text" placeholder='Enter Your Full Name' />
                        </div>

                        <div className='form_group'>
                            <label>Email Address</label>
                            <input type="text" placeholder='Enter Email' />
                        </div>

                        <div className='form_group'>
                            <label>Phone Number</label>
                            <input type="text" placeholder='Enter Phone Number' />
                        </div>

                        <div className='form_group'>
                            <label>Total Fees</label>
                            <input type="text" placeholder='Enter Total Fees' />
                        </div>
                        <div className='form_group'>
                            <label>Initial Paid Amount</label>
                            <input type="text" placeholder='Enter Initial Payment' />
                        </div>

                        <div className='form_group'>
                            <label>Course</label>
                            <br />
                            <select name="" id="">
                                <option value="null" defaultChecked>Select Option</option>
                                <option value="JAVA">JAVA</option>
                                <option value="MERN">MERN</option>
                                <option value="DSA">DSA</option>
                                <option value="PYTHON">PYTHON</option>
                            </select>
                        </div>


                        <div className='form_group'>
                            <label>Next Payment Date </label>
                            <input type="date" />
                        </div>
                        <div className='addfooter'>
                            <div className='addfooterbtn'>
                                <div>
                                    <button className='addfooterclear'>Clear</button>
                                </div>
                                <div>
                                    <button className='addfooteraddstudent'>Add Student</button>
                                </div>

                            </div>

                        </div>
                    </div>



                </div>
            </div>

        </>
    )
}

export default Add_Edit