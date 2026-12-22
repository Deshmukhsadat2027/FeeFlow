import React from 'react'
import ClearFunction from './ClearFunction';


function SubmitFunction(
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
    setisEdit) {
    event.preventDefault();

    if (isEdit === true) {
        dispatch({
            type: "UPDATE",
            payload: {
                id: selectStudent.id,
                name: studentName,
                email,
                phone,
                course,
                totalFees,
                initialPayment,
                initialPaymentDate: new Date().toLocaleDateString("en-GB"),
                nextPaymentDate,
                status: Number(totalFees) - Number(initialPayment) === 0 ? "Paid" : Number(initialPayment) > 0 ? "Partial" : "Not Paid"
            }
        });

    } else {
        dispatch({
            type: "ADD",
            payload: {
                id: Date.now(),
                name: studentName,
                email,
                phone,
                course,
                totalFees,
                initialPayment,
                initialPaymentDate: new Date().toLocaleDateString("en-GB"),
                nextPaymentDate,
                status: Number(totalFees) - Number(initialPayment) === 0 ? "Paid" : Number(initialPayment) > 0 ? "Partial" : "Not Paid"
            }
        });
    }

    ClearFunction(setstudentName, setEmail, setPhone, settotalFees, setinitialPayment, setnextPaymentDate, setCourse, setisEdit);
}

export default SubmitFunction;
