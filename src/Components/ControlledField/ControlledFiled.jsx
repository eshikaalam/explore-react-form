import React, { useState } from 'react'

function ControlledFiled() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(name, email, password);
        if(password.length < 6){
            setError('6 characters or longer password needed.')
        } 
        else{
            setError('');
        }
    }

    const handleEmailChange = e => {
        setEmail(e.target.value);
    }

    const handleNameChange = e => {
        setName(e.target.value);
    }

    const handlePasswordOnChange = e =>{
        console.log(e.target.value);
        setPassword(e.target.value);

        if(password.length < 6){
        setError('password must be 6 characters or longer.')
    }
    else {
        setError('');
    }
    }

    
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" defaultValue={name} onChange={handleNameChange} placeholder='name'/>
            <br />
            <input type="email" name='email' onChange={handleEmailChange} defaultValue={email} placeholder='Email' required/>
            <br />
            <input type="password" onChange={handlePasswordOnChange} name='password' defaultValue={password} placeholder='Password' required />
            <br />
            <input type="submit" value="Submit" />
            
        </form>
        <p style={{color: 'red'}}>
            <small>{error}</small>
        </p>
    </div>
  )
}

export default ControlledFiled