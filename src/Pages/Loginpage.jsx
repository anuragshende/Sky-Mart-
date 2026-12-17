
import React, { useContext } from 'react'
import 'remixicon/fonts/remixicon.css'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Mystore } from '../Context/Authstore'
import {Star} from "lucide-react"
import { toast } from 'react-toastify'
const Loginpage = () => {


  let {registerpage,setloginpage} = useContext(Mystore)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()

  // Login Submit Function
  const loginform = (data) => {
        
   
      

        let user = registerpage.find((val) =>{
             return val.email === data.email && val.password === data.password
        }) 

        if(!user)
        {
         toast.warning("User is already found")
          return
        }

        setloginpage(user)
        localStorage.setItem("logginuser",JSON.stringify(user))
        toast.success("User is loggedin")
        navigate("/main")
  }

  return (
    <div>

      <div className="main flex justify-between">

        {/* LEFT SECTION */}
        <div className="left w-1/2  pl-11">

          <div className='gap-5 p-3'>

            <div className='pt-4 flex gap-5 items-center'>
           
                   
              <div className='bg-[#d4ff16] p-3 rounded-2xl text-black'>
                      <Star></Star>
              </div  >
             
              <h1 className='text-3xl font-bold font-syne'>Sky <span className="text-[#d0ff00] font-syne">Mart</span>
              </h1>
            </div>

            <div className='py-8'>
              <h1 className='text-4xl text-[#d2ff09] font-bold font-syne'>
                Welcome back
              </h1>
            </div>

            <div className='py-6'>
              <h1 className='text-5xl font-syne font-bold'>
                Shop the future.
              </h1>

              <h1 className='text-5xl text-[#B8E001] font-bold font-syne'>
                Today.
              </h1>
            </div>

            <div className='py-8'>
              <p className='font-syne text-gray-300'>
                Thousands of products, lightning-fast delivery, and
              </p>

              <p className='font-syne  text-gray-300'>
                prices that make your wallet happy.
              </p>
            </div>

            {/* STATISTICS */}
            <div className='mt-10'>

              <div className='flex gap-5'>

                <div className='border border-white px-14 p-4 rounded-2xl'>
                  <h3 className='text-xl text-[#c8f400] font-syne font-bold'>
                    20K+
                  </h3>
                  <p className='text-xs mt-1 text-gray-300 font-syne'>
                    Products
                  </p>
                </div>

                <div className='border border-white px-14 p-3 rounded-2xl'>
                  <h3 className='text-xl text-[#c8f400] font-bold font-syne'>
                    50K+
                  </h3>
                  <p className='text-xs mt-1 text-gray-300 font-syne'>
                    Users
                  </p>
                </div>

                <div className='border border-white px-14 p-3 rounded-2xl'>
                  <h3 className='text-xl text-[#c8f400] font-bold font-syne'>
                    4.9★
                  </h3>
                  <p className='text-xs mt-1 text-gray-300 font-syne'>
                    Rating
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="right border-l h-screen w-1/2 border-white ">

          <div className='flex justify-center items-center h-screen'>

            {/* LOGIN FORM */}
            <form
              onSubmit={handleSubmit(loginform)}
              className='border h-[27rem] w-96 rounded-2xl border-white rounded-3xl'
            >

              <div className='p-5'>

                <h3 className='text-white font-bold text-2xl font-syne'>
                  Sign in
                </h3>

                <p className='font-syne mt-4'>
                  Enter your credentials to continue
                </p>

              </div>

              {/* EMAIL INPUT */}
              <div className='px-5'>

                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address"
                    }
                  })}

                  type="email"
                  className='w-80 text-black p-3 rounded-2xl outline-none font-syne'
                  placeholder='Enter the Email'
                    autoComplete="current-password"
                />

                {errors.email && (
                  <p className='text-red-500 text-sm mt-1'>
                    {errors.email.message}
                  </p>
                )}

              </div>

              {/* PASSWORD INPUT */}
              <div className='p-5'>

                <input
                  {...register("password", {
                    required: "Password is required"
                  })}

                  type="password"
                  className='w-80 text-black p-3 rounded-2xl outline-none font-syne'
                  placeholder='Enter the Password'
                />

                {errors.password && (
                  <p className='text-red-500 text-sm mt-1'>
                    {errors.password.message}
                  </p>
                )}

              </div>

              {/* SUBMIT BUTTON */}
              <div className='px-5'>

                <button
                  type="submit"
                  className='bg-[#B8E001] w-80 p-2 text-xl rounded-xl font-syne text-black'
                >
                  Sign in
                </button>

              </div>

              {/* REGISTER NAVIGATION */}
              <div className='mt-5'>

                <p className='text-center text-[14px] font-syne'>

                                    Don't have an account?
         
                  <span
                    onClick={() => navigate("/register")}
                    className='text-[#B8E001] font-bold text-[18px] cursor-pointer font-syne'
                  >
                    {" "}Create one
                  </span>

                </p>

              </div>

            </form>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Loginpage
