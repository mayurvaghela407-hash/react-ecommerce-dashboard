
import { Routes,Route,Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
import Cart from "./pages/Cart"
import Profile from "./pages/Profile"
import Navbar from "./components/Navbar"

export default function App(){

const isLoggedIn = localStorage.getItem("sessionExpiry") > Date.now()

return(

<div>

{isLoggedIn && <Navbar/>}

<Routes>

<Route path="/" element={<Navigate to="/login"/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>

<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/products" element={<Products/>}/>
<Route path="/cart" element={<Cart/>}/>
<Route path="/profile" element={<Profile/>}/>

</Routes>

</div>

)

}
