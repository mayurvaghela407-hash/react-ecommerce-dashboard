
export default function Profile(){

const user = JSON.parse(localStorage.getItem("registeredUser"))

return(

<div className="p-6">

<h1 className="text-xl mb-4">Profile</h1>

<p>Name: {user?.name}</p>
<p>Email: {user?.email}</p>

</div>

)

}
