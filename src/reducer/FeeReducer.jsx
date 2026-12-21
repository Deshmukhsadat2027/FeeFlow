import React from 'react'

const FeeReducer = (state, action) => {

    switch (action.type) {
        case "ADD":
            return [...state, {
                id: Date.now(),
                name: action.payload.name,
                email: action.payload.email,
                phone: action.payload.phone,
                course: action.payload.course,
                totalFees: action.payload.totalFees,
                initialPayment: action.payload.initialPayment,
                initialPaymentDate: action.payload.initialPaymentDate,
                nextPaymentDate: action.payload.nextPaymentDate,
                status: action.payload.status
            }];

        case "DELETE":
            return state.filter((student) => {
                return student.id != action.payload
            });

        case "UPDATE":
            return state.map((student) => {
                return student.id == action.payload.id ? { ...student, ...action.payload } : student
            });

        case "RESET":
            return [];


        default:
            return state;
    }

};

export default FeeReducer