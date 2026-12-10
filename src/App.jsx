import React, { useContext } from 'react'
import { Mystore } from './Context/Authstore'

const App = () => {
 let {count} = useContext(Mystore)

  return (
    <div >
      App
             {count} 
      </div>
  )
}

export default App