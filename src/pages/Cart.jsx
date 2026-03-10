
import {useContext} from "react"
import {CartContext} from "../context/CartContext"

export default function Cart(){

const {cart,removeItem} = useContext(CartContext)

return(

<div className="p-6">

<h1 className="text-xl mb-4">Cart</h1>

{cart.map(item=>{

return(

<div key={item.id} className="border p-3 mb-2 flex justify-between">

<div>

<p>{item.title}</p>
<p>Qty: {item.qty}</p>

</div>

<button
onClick={()=>removeItem(item.id)}
className="text-red-500">

Remove

</button>

</div>

)

})}

</div>

)

}
