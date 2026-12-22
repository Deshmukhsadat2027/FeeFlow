import React, { useContext } from 'react'
import '../style/Add_Payment.css'
import { Studentcontext } from '../context/Usercontext'

const Add_Payment = ({isPayment,setisPayment, paymentStudent}) => {

    const { state, dispatch } = useContext(Studentcontext);

    return (
        <div className='addpaymentcontainer'>
            <div className='addpayment'>
                <div className='addpaymentheader'>
                    <h2>Add Payment</h2>
                    <p>Record student fee payment</p>
                </div>

                <div className='addpaymentbody'>
                    <div className='form_group' id='Add_Payment_Name'>
                        <label>Select Student</label>
                        <select name="" id="">
                            <option value="empty"> SELECT STUDENT</option>

                            {
                                state.map((student) => {
                                    return (<option key={student.id} value={student.name}>{student.name}</option>
                                    )
                                })
                            }

                        </select>
                    </div>

                    <div className='form_group'>
                        <label>Payment Amount</label>
                        <input type="text" placeholder='Enter Phone Number' />
                    </div>

                    <div className='form_group'>
                        <label>Transaction ID</label>
                        <input type="text" placeholder='Enter Phone Number' />
                    </div>

                    <div className='form_group'>
                        <label>Payment Method</label>
                        <br />
                        <select name="" id="">
                            <option value="null" defaultValue>Select Option</option>
                            <option value="UPI">UPI</option>
                            <option value="DEBIT">DEBIT CARD</option>
                            <option value="NET BANKING">NET BANKING</option>
                            <option value="CASH">CASH</option>
                        </select>
                    </div>


                    <div className='form_group'>
                        <label>Payment Date </label>
                        <input type="date" />
                    </div>

                    <div className='addfooter'>
                        <div className='addfooterbtn'>
                            <div>
                                <button className='paymentfooterclearbtn'>Clear</button>
                            </div>
                            <div>
                                <button className='paymentfootersavebtn'>Add Payment</button>
                            </div>

                        </div>

                    </div>
                </div>


            </div>
        </div>

    )
}

export default Add_Payment