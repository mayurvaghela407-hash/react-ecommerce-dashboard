
import {createContext,useState} from "react"

export const CartContext = createContext()

export const CartProvider = ({children})=>{

const [cart,setCart] = useState([])

const addToCart=(product)=>{

const exist = cart.find(p=>p.id===product.id)

if(exist){

setCart(cart.map(p=>
p.id===product.id ? {...p,qty:p.qty+1}:p
))

}else{

setCart([...cart,{...product,qty:1}])

}

}

const removeItem=(id)=>{

setCart(cart.filter(p=>p.id!==id))

}

return(
<CartContext.Provider value={{cart,addToCart,removeItem}}>
{children}
</CartContext.Provider>
)

}
