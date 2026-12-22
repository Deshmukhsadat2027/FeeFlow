import React from 'react'

export const ClearFunction = (setstudentName,setEmail,setPhone,settotalFees,setinitialPayment,setnextPaymentDate,setCourse,setisEdit) => {

    setstudentName("");
    setEmail("");
    setPhone("");
    settotalFees("");
    setinitialPayment("");
    setnextPaymentDate("");
    setCourse("");
    setisEdit(false);

}

export default ClearFunction