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
        remainingPayment: 0,
        initialPaymentDate: "2026-12-01",
        nextPaymentDate: "2026-12-25",
        transactionId: "TXN10001",
        paymentMethod: "UPI",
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
        remainingPayment: 15000,
        initialPaymentDate: "2026-12-05",
        nextPaymentDate: "2027-01-05",
        transactionId: "TXN10002",
        paymentMethod: "Cash",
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
        remainingPayment: 20000,
        initialPaymentDate: "2026-12-01",
        nextPaymentDate: "2027-01-10",
        transactionId: "TXN10003",
        paymentMethod: "UPI",
        status: "Not Paid"
    },
    {
        id: 4,
        name: "Aman",
        email: "aman@gmail.com",
        phone: "9876543213",
        course: "MERN",
        totalFees: 35000,
        initialPayment: 15000,
        remainingPayment: 20000,
        initialPaymentDate: "2026-12-10",
        nextPaymentDate: "2027-01-10",
        transactionId: "TXN10004",
        paymentMethod: "Debit Card",
        status: "Partial"
    },
    {
        id: 5,
        name: "Rohit",
        email: "rohit@gmail.com",
        phone: "9876543214",
        course: "Python",
        totalFees: 22000,
        initialPayment: 22000,
        remainingPayment: 0,
        initialPaymentDate: "2026-12-08",
        nextPaymentDate: "2026-12-30",
        transactionId: "TXN10005",
        paymentMethod: "Net Banking",
        status: "Completed"
    },
    {
        id: 6,
        name: "Arman",
        email: "arman@gmail.com",
        phone: "9876543215",
        course: "Java",
        totalFees: 25000,
        initialPayment: 5000,
        remainingPayment: 20000,
        initialPaymentDate: "2026-12-12",
        nextPaymentDate: "2027-01-12",
        transactionId: "TXN10006",
        paymentMethod: "UPI",
        status: "Partial"
    },
    {
        id: 7,
        name: "Sahil",
        email: "sahil@gmail.com",
        phone: "9876543216",
        course: "React",
        totalFees: 20000,
        initialPayment: 20000,
        remainingPayment: 0,
        initialPaymentDate: "2026-12-15",
        nextPaymentDate: "2026-12-28",
        transactionId: "TXN10007",
        paymentMethod: "Credit Card",
        status: "Completed"
    },
    {
        id: 8,
        name: "Faizan",
        email: "faizan@gmail.com",
        phone: "9876543217",
        course: "MERN",
        totalFees: 30000,
        initialPayment: 0,
        remainingPayment: 30000,
        initialPaymentDate: "2026-12-01",
        nextPaymentDate: "2027-01-15",
        transactionId: "TXN10008",
        paymentMethod: "Cash",
        status: "Not Paid"
    },
    {
        id: 9,
        name: "Adnan",
        email: "adnan@gmail.com",
        phone: "9876543218",
        course: "Python",
        totalFees: 22000,
        initialPayment: 12000,
        remainingPayment: 10000,
        initialPaymentDate: "2026-12-18",
        nextPaymentDate: "2027-01-18",
        transactionId: "TXN10009",
        paymentMethod: "UPI",
        status: "Partial"
    },
    {
        id: 10,
        name: "Karan",
        email: "karan@gmail.com",
        phone: "9876543219",
        course: "Java",
        totalFees: 25000,
        initialPayment: 0,
        remainingPayment: 25000,
        initialPaymentDate: "2026-12-01",
        nextPaymentDate: "2027-01-20",
        transactionId: "TXN10010",
        paymentMethod: "Debit Card",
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