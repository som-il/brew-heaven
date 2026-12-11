import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './AdminLogin.css'
import api_url from '../api.js'

function AdminLogin() {

    const navigate = useNavigate();

    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    
    async function handleLogin(e){

        //let URL = "http://localhost:2000/adminLogin"
        e.preventDefault()
        setLoading(true);

        try{
            let response = await fetch(`${api_url}/adminLogin`,{
                method:"POST",
                headers:{"content-type":"application/json"},
                body:JSON.stringify({username,password})
            })

            const data = await response.json();

            if(!response.ok){
                setError(data.msg);
                return
            }

            else{
                localStorage.setItem("adminToken",data.token)

                if(data.token!=undefined){
                     navigate("/dashboard")
                }
                else{
                    navigate("/admin")
                    setError(data.msg)
                }

               
            }
        }

        catch(error){
            if(error){
                setError("Server is not responding")
            }
        }
         finally{
            setLoading(false)
            }
    }

  return (
    <>
     <div className="admin-login-container">

            <div className="admin-login-box">

                <h1>Brew Haven</h1>

                <p className="admin-subtitle">
                    Admin Panel
                </p>

                <h2>Welcome Back!</h2>

                <p className="admin-description">
                    Login to manage your reservations
                </p>

                <form onSubmit={handleLogin}>

                    <div className="admin-input-group">

                        <label>Username</label>

                        <input
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) =>
                                setUsername(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="admin-input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required
                        />

                    </div>

                    {error && (
                        <p className="admin-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

            </div>

        </div>
    );
    </>
  )
}

export default AdminLogin
