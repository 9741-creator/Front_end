import React,{useState} from "react";
import { useNavigate } from "react-router-dom";

import "./Login.css";

function Login() {
 
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[error,setError]=useState("");
    const navigate=useNavigate();
    const handleLogin=()=>{
        
        if(!email.includes("@")){
            setError("please enter the valid email");
            return;
        }
        if(password.length<6){
            setError("please give the correct password");
            return;
        
    }
        setError("");
       navigate("./shop");
    };
  return (
    <div className="right">
        <div className="one">
        <label className="label">Username:</label>
        <input type="text"className="txt" />
     
      </div>
      <div className="two">
         <label className="email">email:</label>
        <input type="email"  className="lab"
        onChange={(e)=>setEmail(e.target.value)}/>
      </div>
        <div className="three">
         <label>password:</label>
        <input type="password"
        onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div className="four">
        <button onClick={handleLogin} className="lo">Login</button>
        </div>
        <div>
        {error && <p style={{color:"red"}}>{error}</p>}
      </div>
    </div>
  )
}
export default Login;