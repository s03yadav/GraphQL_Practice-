import React, { useState } from 'react'
// toasty imports
import { ToastContainer, toast } from 'react-toastify'

// firebase and authentication imports
import { auth } from '../firebase'
import { sendSignInLinkToEmail } from 'firebase/auth';
    // sendSignInLinkToEmail is a function that provides passwordless email login

const Register = () => {

    const [email, setEmail] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSubmitForm = async(e) => {
            e.preventDefault()
            setLoading(true)

            // define configurations for the authentication 
            const config = {
                url : import.meta.env.VITE_GRAPHQL_REDIRECT, // redirecting url to be provided in advance
                handleCodeInApp : true // tells signIn link will be handled by app itself
            };
            try{
                // pass auth/app detials, email address, configurations for sendSignInLinkToEmail functions 
                await sendSignInLinkToEmail(auth, email, config);

                // success toast after email link sent by Firebase
                toast.success('Confirmation mail sent to your Email ID');
                // email stored on localStorage as key value pair                 
                window.localStorage.setItem('emailFormRegistration', email);
                // email emptied again
                setEmail('');
            } catch (err) {
                toast.error(err.message);
            } finally {
                setLoading(false);
            }


        }   

    const handleChangeForm = (e) => {
        setEmail(e.target.value);
    }   

  return (
    <>
        <div className="container">
            <div className="row p-5">
                <form action="" onSubmit={handleSubmitForm}>
                    <h1 className="text-primary mb-4 font-weight-bold">Registeration Form</h1>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" placeholder='Enter Valid Email Address' name='email' value={email} onChange={handleChangeForm} disabled={loading} className="form-control" />
                    </div>
                    <button className="btn btn-primary font-weight-bold mt-3" disabled={!email || loading} >Submit</button> <ToastContainer/>
                </form>
            </div>
        </div>
    </>
  )
}

export default Register