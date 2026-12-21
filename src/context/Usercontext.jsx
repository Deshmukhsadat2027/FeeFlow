import React, { createContext, useReducer } from 'react'
import FeeReducer from '../reducer/FeeReducer';


export const Studentcontext = createContext();

const initialstate = [
    {
        id: 1,
        name: "Rahul",
        email: "rahul@gmail.com",
        phone: "9876543210",
        course: "MERN",
        totalFees: 30000,
        initialPayment: 30000,
        initialPaymentDate: "2026-12-01",
        nextPaymentDate: null,
        status: "Completed"
    },
    {
        id: 2,
        name: "Awez",
        email: "awez@gmail.com",
        phone: "9876543211",
        course: "Java",
        totalFees: 25000,
        initialPayment: 10000,
        initialPaymentDate: "2026-12-05",
        nextPaymentDate: "2027-01-05",
        status: "Partial"
    },
    {
        id: 3,
        name: "Sadat",
        email: "sadat@gmail.com",
        phone: "9876543212",
        course: "React",
        totalFees: 20000,
        initialPayment: 0,
        initialPaymentDate: null,
        nextPaymentDate: "2027-01-10",
        status: "Not Paid"
    }
];


const Usercontext = ({ children }) => {

    
    const [state, dispatch] = useReducer(FeeReducer, initialstate);


    return (


        <Studentcontext.Provider value={{ state, dispatch }}>{children}</Studentcontext.Provider>

    )
}

export default Usercontext