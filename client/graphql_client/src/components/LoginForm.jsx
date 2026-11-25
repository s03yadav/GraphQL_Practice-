import React, { useState } from 'react'


const Login = () => {

    const [form, setForm] = useState({
        email : '',
        password : ''
    });

    const [loading, setLoading] = useState(false);

    const handleSubmitForm = (e) => {
            e.preventDefault()
        }   

    const handleChangeForm = (e) => {
        setForm({...form, [e.target.name] : e.target.value})
    }   

  return (
    <>
        <div className="container">
            <div className="row p-5">
                <form action="" onSubmit={handleSubmitForm}>
                    <h1 className="text-primary mb-4 font-weight-bold">Login Form</h1>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" placeholder='Enter Valid Email Address' name='email' disabled={loading} className="form-control" onChange={handleChangeForm} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" placeholder='Enter Your Password' name='password' className="form-control" onChange={handleChangeForm} />
                    </div>
                    <button className="btn btn-primary font-weight-bold mt-3" disabled={ !form.email || loading} >Submit</button>
                </form>
            </div>
        </div>
    </>
  )
}

export default Login