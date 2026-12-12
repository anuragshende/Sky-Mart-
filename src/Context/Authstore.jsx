import { createContext, useState } from "react";

export const Mystore = createContext();

 export const  ContectProvider = ({children}) =>{

     const [registerpage,setregisterpage] = useState(JSON.parse(localStorage.getItem("Register User")) || []);
     const [loginpage,setloginpage]  = useState(JSON.parse(localStorage.getItem("logginuser")) || null)

    
        return <Mystore.Provider value={{
                registerpage,
                setregisterpage,
                loginpage,
                setloginpage
        }}>{children}</Mystore.Provider>
 }