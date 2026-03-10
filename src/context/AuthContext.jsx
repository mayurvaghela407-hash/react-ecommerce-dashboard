
import {createContext,useState} from "react"

export const AuthContext = createContext()

export const AuthProvider = ({children})=>{

const [user,setUser] = useState(
JSON.parse(localStorage.getItem("registeredUser"))
)

const login=(email,password)=>{

const storedUser = JSON.parse(localStorage.getItem("registeredUser"))

if(storedUser && storedUser.email===email && storedUser.password===password){

const expiry = Date.now() + 5*60*1000
localStorage.setItem("sessionExpiry",expiry)

setUser(storedUser)
return true

}

return false
}

const logout=()=>{
localStorage.removeItem("sessionExpiry")
setUser(null)
}

return(
<AuthContext.Provider value={{user,login,logout}}>
{children}
</AuthContext.Provider>
)

}
