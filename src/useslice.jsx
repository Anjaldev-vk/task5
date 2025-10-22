import { createSlice } from "@reduxjs/toolkit";


const useslice=createSlice({
    name:'user',
    initialState:{
        users:[],
        loading:false,
        error:null 
    },
    reducers:{
        fetchstart:(state)=>{
            state.loading=true,
            state.error=null
        },
        fetchsuccess:(state,action)=>{
            state.users=action.payload,
            state.loading=false

        },
        fetchfail:(state,action)=>{
            state.loading=false,
            state.error=action.payload
        }
    }
})
export const{fetchstart,fetchsuccess,fetchfail}=useslice.actions
export default useslice.reducer