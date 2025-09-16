import { configureStore } from "@reduxjs/toolkit";
import transactionTypes from "../features/transactionTypes/transactionTypeSlices";
import transactionsReducer from "../features/transactions/transactionSlice";

const store = configureStore({
    reducer: {
        transactionTypes, // cada pequena porção é uma fatia (slice) do nosso estado global
        transactions: transactionsReducer
    },
});

export default store;