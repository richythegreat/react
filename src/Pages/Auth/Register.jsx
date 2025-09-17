import { useState } from "react";

export default function Register(){

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    })

    function handleRegister(e){
        e.preventDefault()
        console.log(formData)
    }
    return(
        <>
        <h1 className="title">Please register!</h1>

        <form onSubmit={handleRegister}>
            <div>
                <input type="text" placeholder="Name" value={formData.name} onChange={(e)=> setFormData({...formData, name: e.target.value})}/>
                
            </div>
        
            <div>
                <input type="email" placeholder="Email" value={formData.email} onChange={(e)=> setFormData({...formData, email: e.target.value})}/>
                
            </div>
        
            <div>
                <input type="password" placeholder="Password" value={formData.password} onChange={(e)=> setFormData({...formData, password: e.target.value})}/>
                
            </div>

            <button type="submit" className="primary-btn">Register</button>
        </form>
        </>
    );
}