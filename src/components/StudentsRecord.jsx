import React, { useContext, useState } from 'react'
import '../style/StudentsRecord.css'
import StudentDashboardList from './StudentDashboardList'
import { Studentcontext } from '../context/Usercontext';

const StudentsRecord = () => {
    const [filter, setfilter] = useState(false);
    const [deploye, setdeploye] = useState(0);

    const { state } = useContext(Studentcontext);

    function viewmoreHandler() {
        if (filter == false) {
            setfilter("All");
        } else {
            setfilter(false);
        }

    }

    return (
        <>
            <div className='studentfeerecord_container'>
                <div className='studentfeerecord'>

                    <div className='studentfeerecordheading_left'>
                        <div className='studentfeerecordheading_left_details'>

                            <h3>Student Fee Record</h3>
                            <p>Manage all student fee details</p>
                        </div>

                    </div>

                    <div className='studentfeerecordheading_right'>
                        <div className='studentfeerecordheading_right_searchbar'>
                            <input type="text" placeholder='Search Student....' />
                        </div>

                        <div className='studentfeerecordheading_right_buttons'>
                            <button onClick={() => { viewmoreHandler() }}>{filter == false ? "VIEW MORE" : "VIEW LESS"} {state.length - deploye} </button>
                            <button onClick={() => { setfilter("Paid") }}>Paid</button>
                            <button onClick={() => { setfilter("Unpaid") }}>Unpaid</button>
                        </div>
                    </div>

                    <div className='studentlist'>
                        {/* BHAI YAHA STUDENT LIST KO COMPONENT LEKAR DIKHA */
                            <StudentDashboardList filter={filter} setdeploye={setdeploye} />
                        }
                    </div>

                </div>
            </div>

        </>
    )
}

export default StudentsRecord