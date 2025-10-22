import { configureStore } from "@reduxjs/toolkit";
import useslice from "./useslice";


const store=configureStore({
    reducer:{
        user:useslice
    }
})
export default store;