import React from 'react'

function SimpleForm() {

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(e.target.name.value);
        console.log(e.target.email.value)
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name='name' placeholder='your name'/>
            <br />
            <input type="email" name='email' placeholder='Your email' />
            <br />
            <input type="submit" value="Submit" />
        </form>
    </div>
  )
}

export default SimpleForm;