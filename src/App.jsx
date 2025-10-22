
import './App.css'
import{useDispatch,useSelector} from 'react-redux'
import { fetchuser } from './thunk'
import { useEffect } from 'react'


function App() {
  const dispatch=useDispatch();
  const {users,loading,error}=useSelector(state=>state.user)
  useEffect(()=>{
    dispatch(fetchuser());
  },[dispatch])
if (loading) {
  return <h1>Loading...</h1>;
}

if (error) {
  return <h1>Error: {error}</h1>;
}

  return (
    <>
    {users.map((user)=>{ 
       return <li key={user.id}>{user.name}</li>
    })}

     
    </>
  )
}

export default App
