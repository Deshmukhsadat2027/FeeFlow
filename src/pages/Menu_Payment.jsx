import React, { useState } from 'react'
import Studentlist from '../components/Studentlist'
import Add_Payment from '../components/Add_Payment'

const Menu_Payment = () => {

  const[paymentStudent, setpaymentStudent] = useState("");

  const[isPayment , setisPayment] = useState(false);

  console.log(isPayment,paymentStudent)
  return (
    <div>
      <Studentlist setpaymentStudent={setpaymentStudent} setisPayment={setisPayment} />

      <Add_Payment  paymentStudent={paymentStudent} isPayment={isPayment} setisPayment={setisPayment} />
    </div>
  )
}

export default Menu_Payment