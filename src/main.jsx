import { createRoot } from 'react-dom/client'
import './index.css'
import { ContectProvider } from './Context/Authstore.jsx'
import Approutes from './routes/Approutes.jsx'
import {ToastContainer }from "react-toastify"

createRoot(document.getElementById('root')).render(
 
 <ContectProvider >
        <ToastContainer>

        </ToastContainer>
      
         <Approutes></Approutes>
 </ContectProvider>
   

)
