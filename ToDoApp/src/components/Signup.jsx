import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { APIUrl, handleError, handleSuccess } from '../Utils';


function Signup() {





    const [signupInfo, setSignupInfo] = useState({
        name: '',
        email: '',
        password: ''
    })

    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        const copySignupInfo = { ...signupInfo };
        copySignupInfo[name] = value;
        setSignupInfo(copySignupInfo);
    }

    const handleSignup = async (e) => {
        e.preventDefault();
        const { name, email, password } = signupInfo;
        if (!name || !email || !password) {
            return handleError('name, email and password are required')
        }
        try {
            const url = `${APIUrl}/auth/signup`;
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(signupInfo)
            });
            const result = await response.json();
            const { success, message, error } = result;
            if (success) {
                handleSuccess(message);
                setTimeout(() => {
                    navigate('/')
                }, 500)
            } else if (error) {
                const details = error?.details[0].message;
                handleError(details);
            } else if (!success) {
                handleError(message);
            }
            console.log(result);
        } catch (err) {
            handleError(err);
        }
    }




  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-gray-100'>
        <form onSubmit={handleSignup}>
    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">SignUp</legend>

        <label className="label">Name</label>
        <input type="text" className="input" placeholder="Name"  name='name' value={signupInfo.name} onChange={handleChange}  />

        <label className="label">Email</label>
        <input type="email" className="input" placeholder="Email"  name='email' value={signupInfo.email} onChange={handleChange}/>

        <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" name='password' value={signupInfo.password} onChange={handleChange}/>

        <button className="btn btn-neutral mt-4">SignUP</button>
        <p>Already have an account? &nbsp; <Link to="/">Login</Link></p>
      </fieldset>
      <ToastContainer />
      </form>

    </div>
  )
}

export default Signup