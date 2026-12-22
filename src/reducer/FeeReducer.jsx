import React from 'react'

const FeeReducer = (state, action) => {

    switch (action.type) {

        case "ADD": {

            const totalFees = Number(action.payload.totalFees);
            const initialPayment = Number(action.payload.initialPayment);
            const remainingPayment = totalFees - initialPayment;

            return [...state, {
                id: Date.now(),
                name: action.payload.name,
                email: action.payload.email,
                phone: action.payload.phone,
                course: action.payload.course,
                totalFees: totalFees,
                initialPayment: initialPayment,
                remainingPayment: remainingPayment,
                initialPaymentDate: action.payload.initialPaymentDate,
                nextPaymentDate: action.payload.nextPaymentDate,
                TransactionId: action.payload.TransactionId || null,
                PaymentMethod: action.payload.PaymentMethod || null,

                status: remainingPayment === 0 ? "Completed" : initialPayment > 0 ? "Partial" : "Not Paid"
            }];
        }


        case "DELETE":

            return state.filter((student) => {
                return student.id !== action.payload;
            });


        case "UPDATE":

            return state.map((student) => {
                return student.id === action.payload.id
                    ? { ...student, ...action.payload }
                    : student;
            });


        case "PAYMENTUPDATE":

            return state.map((student) => {

                if (student.id === action.payload.id) {

                    const amount = Number(action.payload.amount);

                    const totalFees = Number(student.totalFees);
                    const alreadyPaid = Number(student.initialPayment);

                    const remainingBeforePayment = totalFees - alreadyPaid;

                    if (!Number.isFinite(amount) || amount <= 0 || amount > remainingBeforePayment) {
                        return student;
                    }

                    const updatedPayment = alreadyPaid + amount;

                    const remainingPayment = totalFees - updatedPayment;

                    return {
                        ...student,

                        initialPayment: updatedPayment,

                        remainingPayment: remainingPayment,

                        TransactionId: action.payload.TransactionId,
                        PaymentMethod: action.payload.PaymentMethod,


                        status: remainingPayment === 0 ? "Completed" : "Partial"
                    };
                }

                return student;
            });


        default:
            return state;
    }

};
export default FeeReducer