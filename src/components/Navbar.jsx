
import {Link} from "react-router-dom"

export default function Navbar(){

return(

<div className="bg-black text-white p-4 flex gap-6">

<Link to="/dashboard">Dashboard</Link>
<Link to="/products">Products</Link>
<Link to="/cart">Cart</Link>
<Link to="/profile">Profile</Link>

</div>

)

}
