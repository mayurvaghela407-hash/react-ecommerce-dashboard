
import {useState,useContext} from "react"
import {AuthContext} from "../context/AuthContext"
import {useNavigate} from "react-router-dom"

export default function Login(){

const {login} = useContext(AuthContext)
const nav = useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [error,setError] = useState("")

const handle=()=>{

const ok = login(email,password)

if(ok){

nav("/dashboard")

}else{

setError("Invalid credentials")

}

}

return(

<div className="flex justify-center items-center h-screen">

<div className="bg-white p-6 shadow w-80">

<h2 className="text-xl mb-4">Login</h2>

<input placeholder="Email"
className="border p-2 w-full mb-2"
onChange={(e)=>setEmail(e.target.value)}/>

<input type="password"
placeholder="Password"
className="border p-2 w-full mb-2"
onChange={(e)=>setPassword(e.target.value)}/>

<button
onClick={handle}
className="bg-green-500 text-white w-full py-2">

Login

</button>

<p className="text-red-500">{error}</p>

</div>

</div>

)

}
