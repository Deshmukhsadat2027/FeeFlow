import React, { useContext, useState } from 'react'
import '../style/Add_Payment.css'
import { Studentcontext } from '../context/Usercontext'

const Add_Payment = () => {

    const { state, dispatch } = useContext(Studentcontext);

    const [additionalPayment, setadditionalPayment] = useState("");
    const [transactionId, settransactionId] = useState("");
    const [paymentMethod, setpaymentMethod] = useState("");
    const [Payee, setPayee] = useState("");

    function submitHandler(event) {
        event.preventDefault();

        if (!Payee) {
            alert("Please Select Student");
            return;
        }

        if (!additionalPayment || Number(additionalPayment) <= 0) {
            alert("Enter Valid Payment Amount");
            return;
        }

        if (!transactionId.trim()) {
            alert("Enter Transaction ID");
            return;
        }

        if (!paymentMethod) {
            alert("Select Payment Method");
            return;
        }

        const selectedStudent = state.find(
            (student) => student.id == Payee
        );

        if (!selectedStudent) {
            alert("Student Not Found");
            return;
        }

        const pendingFees = Number(selectedStudent.totalFees) -
            Number(selectedStudent.initialPayment);

        if (Number(additionalPayment) > pendingFees) {
            alert("Payment is greater than pending fees");
            return;
        }

        dispatch({
            type: "PAYMENTUPDATE",
            payload: {
                id: Number(Payee),
                amount: additionalPayment,
                TransactionId: transactionId,
                PaymentMethod: paymentMethod,
            }
        });

        clearHandler();
    }

    function clearHandler() {
        setadditionalPayment("");
        settransactionId("");
        setpaymentMethod("");
        setPayee("")
    }

    return (

        <form onSubmit={(event) => { submitHandler(event) }} >

            <div className='addpaymentcontainer'>
                <div className='addpayment'>
                    <div className='addpaymentheader'>
                        <h2>Add Payment</h2>
                        <p>Record student fee payment</p>
                    </div>

                    <div className='addpaymentbody'>
                        <div className='form_group' id='Add_Payment_Name'>
                            <label>Select Student</label>
                            <select value={Payee || ""} onChange={(e) => { setPayee(e.target.value) }}>
                                <option value=""> SELECT STUDENT</option>

                                {
                                    state.map((student) => {
                                        return (<option key={student.id} value={student.id}>{student.name}</option>
                                        )
                                    })
                                }

                            </select>
                        </div>

                        <div className='form_group'>
                            <label>Payment Amount</label>
                            <input value={additionalPayment ?? ""} onChange={(e) => { setadditionalPayment(e.target.value) }} type="text" placeholder='Enter Amount' />
                        </div>

                        <div className='form_group'>
                            <label>Transaction ID</label>
                            <input value={transactionId || ""} onChange={(e) => { settransactionId(e.target.value) }} type="text" placeholder='Transaction Id' />
                        </div>

                        <div className='form_group'>
                            <label>Payment Method</label>
                            <br />
                            <select value={paymentMethod || ""} onChange={(e) => { setpaymentMethod(e.target.value) }}>
                                <option value="">Select Option</option>
                                <option value="UPI">UPI</option>
                                <option value="DEBIT">DEBIT CARD</option>
                                <option value="NET BANKING">NET BANKING</option>
                                <option value="CASH">CASH</option>
                            </select>
                        </div>


                        {/* <div className='form_group'>
                            <label>Payment Date </label>
                            <input  type="date" />
                        </div> */}

                        <div className='addfooter'>
                            <div className='addfooterbtn'>
                                <div>
                                    <button type='button' className='paymentfooterclearbtn' onClick={() => { clearHandler() }}>Clear</button>
                                </div>
                                <div>
                                    <button type='submit' className='paymentfootersavebtn'>Add Payment</button>
                                </div>

                            </div>

                        </div>
                    </div>


                </div>
            </div>
        </form>


    )
}

export default Add_Payment