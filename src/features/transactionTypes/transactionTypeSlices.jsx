import { createSlice } from "@reduxjs/toolkit";

// Estado inicial dessa fatia do estado global
const initialState = {
    types: [
        'Depósito',
        'Transferência',
        'Saque'
    ],
};

const transactionTypeSlices = createSlice({
    name: "transactionTypes",
    initialState // como essa fatia do estado global vai começar
});

export default transactionTypeSlices.reducer;