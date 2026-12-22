import React from 'react'

const FeeReducer = (state, action) => {

    switch (action.type) {

        // ADD STUDENT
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
                transactionId: action.payload.transactionId || null,
                paymentMethod: action.payload.paymentMethod || null,

                status: remainingPayment === 0
                    ? "Completed"
                    : initialPayment > 0
                        ? "Partial"
                        : "Not Paid"
            }];
        }


        // DELETE STUDENT
        case "DELETE":

            return state.filter((student) => {
                return student.id !== action.payload;
            });


        // UPDATE STUDENT DETAILS
        case "UPDATE":

            return state.map((student) => {
                return student.id === action.payload.id
                    ? { ...student, ...action.payload }
                    : student;
            });


        // UPDATE PAYMENT
        case "PAYMENTUPDATE":

            return state.map((student) => {

                if (student.id === action.payload.id) {

                    const amount = Number(action.payload.amount);

                    const totalFees = Number(student.totalFees);
                    const alreadyPaid = Number(student.initialPayment);

                    const remainingBeforePayment = totalFees - alreadyPaid;

                    // Validation
                    if (
                        !Number.isFinite(amount) ||
                        amount <= 0 ||
                        amount > remainingBeforePayment
                    ) {
                        return student;
                    }

                    const updatedPayment = alreadyPaid + amount;

                    const remainingPayment = totalFees - updatedPayment;

                    return {
                        ...student,

                        initialPayment: updatedPayment,

                        remainingPayment: remainingPayment,

                        transactionId: action.payload.transactionId,

                        paymentMethod: action.payload.paymentMethod,

                        initialPaymentDate: action.payload.paymentDate,

                        status: remainingPayment === 0
                            ? "Completed"
                            : "Partial"
                    };
                }

                return student;
            });


        default:
            return state;
    }

};
export default FeeReducer