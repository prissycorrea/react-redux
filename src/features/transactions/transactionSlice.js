import { createSelector, createSlice } from "@reduxjs/toolkit";

// Estado inicial dessa fatia do estado global
const initialState = {
    transactions: [],
};

// Slice: pedaço do estado global
const transactionsSlice = createSlice({
    name: "transactions",
    initialState,
    reducers: {
        addTransaction: (state, action) => {
            let value = Math.abs(action.payload.value);

            if (action.payload.type != 'Depósito') {
                value = -(value);
            } else {
                value = Math.abs(action.payload.value);
            }

            action.payload.value = value;

            state.transactions.push({
                ...action.payload, // { transactionType, transactionValue }
                id: state.transactions.length + 1,
                date: new Date().toISOString(),
            });
            }
    }
});

// Selector com transformação de dados (como a data que vem como string e queremos como Date)
export const selectTransactions = createSelector(state => state.transactions.transactions, (transactions) => {
    return transactions.map(t => {
        return {
            ...t,
            date: new Date(t.date)
        }
    });
})

// Selector que calcula o saldo atual
export const selectCurrentBalance = createSelector(
    selectTransactions,
    transactions => transactions.reduce((balance, t) => balance + t.value, 0)
)

export const { addTransaction } = transactionsSlice.actions; // exportando a action creator

export default transactionsSlice.reducer;