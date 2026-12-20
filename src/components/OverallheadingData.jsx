import React from 'react'
import '../style/OverallheadingData.css'

const OverallheadingData = () => {
    return (
        <>
            <div className='overallheadingData'>

                {/* Total Fees */}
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
                    <h3>₹5,00,000</h3>
                    <p>Total expected fees</p>
                </div>

                {/* Paid Amount */}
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
                    <h3>₹3,50,000</h3>
                    <p>Successfully collected</p>
                </div>

                {/* Pending Fees */}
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
                    <h3>₹1,50,000</h3>
                    <p>Remaining amount</p>
                </div>

                {/* Total Students */}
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
                    <h3>120</h3>
                    <p>Registered students</p>
                </div>

            </div>

        </>
    )
}

export default OverallheadingData