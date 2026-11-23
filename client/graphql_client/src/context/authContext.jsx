import { createContext, useReducer } from "react"
import React from 'react'


// reducer
const firebaseReducer = (state, action) => {
    switch(action.type){
        case "LOGGED_IN_USER" :
            return {...state, user : action.payload }
        default: 
            return state;
    }
    
}

// state
const initState = {
    user : null
}


// create context 
const AuthConext = createContext();


// context provider 
const AuthProvider = ({ children }) => {

    // useReducer() accepts two main arguments: reducerFunction, initialState
    const [state, dispatch] = useReducer(firebaseReducer, initState);

    // It returns two values: state (Current state / current authentication information) and 
    // dispatch (Function used to send actions to the reducer,
    //           Allows components to update the authentication information)


    const value = {state, dispatch}
    // value variable contains state and function returned from the variable function.

    return(
        <AuthConext.Provider value={value}>
            {children}
        </AuthConext.Provider>
    );
    /* 
    Provider is responsible for making the data available to its child components. 
            here :
                - AuthContext.Provider : Provides the context to the child 
                - value = {value} : Passes the state and dispatch object to those components 
                - { children } : Renders whatever components are wrapped inside AuthProvider 
    */
}



export {AuthConext, AuthProvider}



/*

this code is combination of React Conext API + useReducer(), Together they are being used to 
create a centralised authentication state managment system. 

The main purpose is to manage the logged user information and make it accessible to different 
child components without props drilling. 

*/