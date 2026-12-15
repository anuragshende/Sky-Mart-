import React from 'react'
import { createBrowserRouter, RouterProvider} from "react-router-dom";
import Autthlayout from './layout/Autthlayout';
import Loginpage from '../Pages/Loginpage';
import Registerpage from '../Pages/Registerpage';
import Mainlayout from './layout/Mainlayout';
import Homepage from '../Pages/Homepage';
import Aboutpage from '../Pages/Aboutpage';
import Shoppage from '../Pages/Shoppage';
import CartPage from '../Pages/CartPage';
const Approutes = () => {


    let router =  createBrowserRouter([
        
      {
         path:"/",
         element:<Autthlayout></Autthlayout>,
         children:[
          {
             path:"",
             element:<Loginpage></Loginpage>,

          },
          {
            path:"register",
            element:<Registerpage></Registerpage>
          }
         ]
      },

      {
        path:"/main",
        element:<Mainlayout></Mainlayout>,
        children:[
          {
              path:"",
              element:<Homepage></Homepage>
          },
          {
            path:"about",
            element:<Aboutpage></Aboutpage>
          },
          {
            path:"shop",
            element:<Shoppage></Shoppage>
          },
          {
             path:"cart",
             element:<CartPage></CartPage>
          }
        ]
      }
    ])
   
  return (
    <div>
    
       <RouterProvider router={router}>
              
       </RouterProvider>
    </div>
  )
}

export default Approutes