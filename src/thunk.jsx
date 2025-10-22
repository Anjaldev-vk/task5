import { fetchfail, fetchstart, fetchsuccess } from "./useslice";


export const fetchuser = ()=> async (dispatch) => {
    try{
        dispatch(fetchstart())
        const res=await fetch('https://jsonplaceholder.typicode.com/users')
        const data=await res.json()
        dispatch(fetchsuccess(data))
        
    }catch(err){
        dispatch(fetchfail(err?.message || "Unknown error"))
    }

}