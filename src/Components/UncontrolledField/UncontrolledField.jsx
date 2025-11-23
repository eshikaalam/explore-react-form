import React, { useRef } from 'react'

function UncontrolledField() {
    const emailRef = useRef('');
    const passwordRef = useRef('');

    const handleSubmit = e =>{
        e.preventDefault();
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        console.log(email, password);

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
           <input ref={emailRef} type="email" name=""/> 
           <br />
           <input type="password" ref={passwordRef} name="" />
           <br />
           <input type="submit" value="Submit" />
        </form>
    </div>
  )
}

export default UncontrolledField