import React, { useContext } from 'react'
import '../style/OverallheadingData.css'
import { Studentcontext } from '../context/Usercontext'

const OverallheadingData = () => {
    const { state } = useContext(Studentcontext);

    const ramount = state.reduce((sum,student)=>{
        return sum + student.remainingPayment
    },0)

    const pamount = state.reduce((sum,student)=>{
        return sum + student.initialPayment
    },0)

    return (
        <>
            <div className='overallheadingData'>

                <div className='top_icon'>
                    <div className='headingdatafull'>
                        <div className='headingdatasymbol'>
                            <div className='symbolspan_div'>
                                <i className="fa-solid fa-indian-rupee-sign"></i>
                            </div>
                        </div>
                        <div className='headingdatalabel'>
                            <p>Total Fees</p>
                        </div>
                    </div>
                    <h3>{state.reduce((sum,student)=>{
                            return sum + student.totalFees
                    },0)}</h3>
                    <p>Total expected fees</p>
                </div>

                <div className='top_icon'>
                    <div className='headingdatafull'>
                        <div className='headingdatasymbol'>
                            <div className='symbolspan_div'>
                                <i className="fa-solid fa-check"></i>
                            </div>
                        </div>
                        <div className='headingdatalabel'>
                            <p>Paid Amount</p>
                        </div>
                    </div>
                    <h3>{pamount}</h3>
                    <p>Successfully collected</p>
                </div>

                <div className='top_icon'>
                    <div className='headingdatafull'>
                        <div className='headingdatasymbol'>
                            <div className='symbolspan_div'>
                                <i className="fa-solid fa-triangle-exclamation"></i>
                            </div>
                        </div>
                        <div className='headingdatalabel'>
                            <p>Pending Fees</p>
                        </div>
                    </div>
                    <h3>{ ramount }</h3>
                    <p>Remaining amount</p>
                </div>

                <div className='top_icon'>
                    <div className='headingdatafull'>
                        <div className='headingdatasymbol'>
                            <div className='symbolspan_div'>
                                <i className="fa-solid fa-user-graduate"></i>
                            </div>
                        </div>
                        <div className='headingdatalabel'>
                            <p>Total Students</p>
                        </div>
                    </div>
                    <h3>{state.length}</h3>
                    <p>Registered students</p>
                </div>

            </div>

        </>
    )
}

export default OverallheadingData