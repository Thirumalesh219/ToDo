import axios from 'axios'
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Signup.css'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';

function Signup(){
    let username=useRef();
    let password1=useRef();
    let password2=useRef();
    let email=useRef();
    let [message,setMessage]=useState('');
    const navigate=useNavigate();
    const handleSubmit=async(event)=>{
        event.preventDefault();
        const payload = {
          username: username.current.value,
          email: email.current.value,
          password1: password1.current.value,
          password2: password2.current.value,
        };
        try
        {
            const res=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/signup`,payload)
            if(res.data?.message==='Success')
                navigate('/login')
            else
                setMessage(res.data?.errors?.[0]?.msg || res.data?.message)
       }
       catch(err)
       {
            setMessage(
                err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
       }
    }
    useEffect(()=>{
        username.current.focus();
    },[]);
    return (<>
        <div className="signup-container">
            <form className="signup-form" onSubmit={handleSubmit}>
                <h2 className="signup-heading">Create an Account</h2>
                <input className="signup-input" type="text" ref={username} placeholder="Username" required/>
                <input className="signup-input" type="text" ref={email} placeholder="Email" required/>
                <input className="signup-input" type="password" ref={password1} placeholder="Password" required/>
                <input className="signup-input" type="password" ref={password2} placeholder="Re-enter Password" required/>
                <input className="signup-button" type="submit" value="Signup" />
                <p className="signup-link-text">
                    Already have an account? <Link className="signup-link" to="/login">Login</Link>
                </p>
                {message && (
                    <div className="error-message">
                        <span>{message}</span>
                        <button
                            type='button'
                            className="close-button"
                            onClick={() => setMessage('')}
                        >
                            x
                        </button>
                    </div>
                )}
            </form>
        </div>
    </>);
}
export default Signup;
