
import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form";
import { Mystore } from '../Context/Authstore';

const Registerpage = () => {

    let { registerpage, setregisterpage,} = useContext(Mystore)

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const Onsubmit = (data) => {
     let arr = [...registerpage,data]
    setregisterpage(arr)
    alert("RegisterSucessfull");
    localStorage.setItem("Register User",JSON.stringify(arr))
    console.log("Reg",arr)
 reset()
  }

  return (
    <div>

      <div className='pt-6'>
        <h1 className='text-center text-3xl mb-4 font-bold'>
          Sky <span className='text-[#B8E001]'>Mart</span>
        </h1>
      </div>

      <div className='flex justify-center pt-8'>

        <form onSubmit={handleSubmit(Onsubmit)}>

          <div className='border-2 border-gray-700 rounded-2xl w-[26rem] min-h-[30rem] p-3'>

            <div>
              <h2 className='text-3xl pt-8 font-bold font-serif'>
                Create account
              </h2>
              <p className='text-sm text-gray-400'>
                Join SkyMart and start shopping
              </p>
            </div>

            <div className='flex flex-col gap-5 mt-9'>

              {/* Name */}
              <div>
                <input
                  {...register("name", {
                    required: "Name is required"
                  })}
                  type="text"
                  className='w-full text-black bg-gray-600 border border-gray-500 rounded-2xl p-2 outline-none'
                  placeholder='Full Name'
                />

                {errors.name && (
                  <p className='text-red-500'>{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address"
                       
                    }
                  })}
                  type="email"
                  className='w-full text-black bg-gray-600 border border-gray-500 rounded-2xl p-2 outline-none'
                  placeholder='Email'
                  autoComplete="new-password"
                />

                {errors.email && (
                  <p className='text-red-500'>{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <input
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                      message: "Use 6+ characters with uppercase, lowercase, number and special character"
                    }
                  })}
                  type="password"
                  className='w-full text-black bg-gray-600 border border-gray-500 rounded-2xl p-2 outline-none'
                  placeholder='Password'
                />

                {errors.password && (
                  <p className='text-red-500'>{errors.password.message}</p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className='text-center bg-[#B8E001] w-full p-2 border rounded-2xl text-black mb-3'
                >
                  Create Account
                </button>

                <p className='text-center'>
                  Already have an account?

                  <span
                    className='text-[#B8E001] cursor-pointer'
                    onClick={() => navigate("/")}
                  >
                    {" "}Sign in
                  </span>
                </p>
              </div>

            </div>
          </div>

        </form>
      </div>
    </div>
  )
}

export default Registerpage
