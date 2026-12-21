import React, { useContext } from 'react'
import '../style/Add_Payment.css'
import { Studentcontext } from '../context/Usercontext'

const Add_Payment = () => {

    const {dispatch} = useContext(Studentcontext);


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
                        <select value={studentName} onChange={(e)=>{e.target.value}}>
                            <option value=""> SELECT STUDENT</option>
                            <option value="SD">Deshmukh Sadat</option>
                            <option value="AS">AWEZ SHAIKH</option>
                            <option value="SS">SAYYED SHAHNAWAZ</option>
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
                            <option value="null" defaultChecked>Select Option</option>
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