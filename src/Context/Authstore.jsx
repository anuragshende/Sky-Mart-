import { createContext, useState } from "react";

export const Mystore = createContext();

 export const  ContectProvider = ({children}) =>{

     const [registerpage,setregisterpage] = useState(JSON.parse(localStorage.getItem("Register User")) || []);
     const [loginpage,setloginpage]  = useState(JSON.parse(localStorage.getItem("logginuser")) || null)
    const [search, setsearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sortBy, setSortBy] = useState("featured");
    
        return <Mystore.Provider value={{
                registerpage,
                setregisterpage,
                loginpage,
                setloginpage,
                search,
                setsearch,
                category,
                setCategory,
                sortBy,
                setSortBy
        }}>{children}</Mystore.Provider>
 }