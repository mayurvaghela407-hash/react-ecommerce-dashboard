
import {useState} from "react"
import {useNavigate} from "react-router-dom"

export default function Register(){

const nav = useNavigate()

const [form,setForm] = useState({name:"",email:"",password:""})

const submit=(e)=>{

e.preventDefault()

localStorage.setItem("registeredUser",JSON.stringify(form))

nav("/login")

}

return(

<div className="flex justify-center items-center h-screen">

<form onSubmit={submit} className="bg-white p-6 shadow w-80">

<h2 className="text-xl mb-4">Register</h2>

<input placeholder="Name" className="border p-2 w-full mb-2"
onChange={(e)=>setForm({...form,name:e.target.value})}/>

<input placeholder="Email" className="border p-2 w-full mb-2"
onChange={(e)=>setForm({...form,email:e.target.value})}/>

<input type="password" placeholder="Password"
className="border p-2 w-full mb-4"
onChange={(e)=>setForm({...form,password:e.target.value})}/>

<button className="bg-blue-500 text-white w-full py-2">Register</button>

</form>

</div>

)

}
