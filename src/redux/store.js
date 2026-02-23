import { configureStore } from "@reduxjs/toolkit";
import searchReducer from './featues/searchSlice'
import collectionReducer from './featues/collectionSlice'


export const store = configureStore({
    reducer:{
        search: searchReducer,
        collection: collectionReducer
    }
})