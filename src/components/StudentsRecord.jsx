import React from 'react'
import '../style/StudentsRecord.css'
import StudentDashboardList from './StudentDashboardList'

const StudentsRecord = () => {
    return (
        <>
            <div className='studentfeerecord_container'>
                <div className='studentfeerecord'>

                    <div className='studentfeerecordheading_left'>
                        <div className='studentfeerecordheading_left_details'>

                            <h3>Student Fee Records</h3>
                            <p>Manage all student fee details</p>
                        </div>

                        <div className='viewall'>
                            <button>View ALL</button>
                        </div>
                    </div>



                    <div className='studentfeerecordheading_right'>
                        <div className='studentfeerecordheading_right_searchbar'>
                            <input type="text" placeholder='Search Student....' />
                        </div>

                        <div className='studentfeerecordheading_right_buttons'>
                            <button>All</button>
                            <button>Paid</button>
                            <button>Unpaid</button>
                        </div>
                    </div>

                    <div className='studentlist'>
                        {/* BHAI YAHA STUDENT LIST KO COMPONENT LEKAR DIKHA */
                            <StudentDashboardList/>
                        }
                    </div>

                </div>
            </div>

        </>
    )
}

export default StudentsRecord