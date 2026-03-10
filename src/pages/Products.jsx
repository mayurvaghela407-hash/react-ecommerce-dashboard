
import {useEffect,useState,useContext} from "react"
import {CartContext} from "../context/CartContext"

export default function Products(){

const [products,setProducts] = useState([])
const {addToCart} = useContext(CartContext)

useEffect(()=>{

fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=>setProducts(data))

},[])

return(

<div className="grid md:grid-cols-3 gap-6 p-6">

{products.map(p=>{

return(

<div key={p.id} className="border p-4">

<img src={p.image} className="h-40 mx-auto"/>

<h2 className="text-sm mt-2">{p.title}</h2>

<p className="font-bold">${p.price}</p>

<button
onClick={()=>addToCart(p)}
className="bg-blue-500 text-white px-3 py-1 mt-2">

Add to Cart

</button>

</div>

)

})}

</div>

)

}
