import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import { Box , Activity,Star,MoveRight,ShoppingCart,Zap,ShieldCheck,Tag} from 'lucide-react'
import { Mystore } from '../Context/Authstore'
import { useNavigate } from 'react-router-dom'



const Homepage = () => {
               
   let {registerpage, products,setproducts} = useContext(Mystore)

    let user = JSON.parse(localStorage.getItem("Register User"));

   let lastUser = user[user.length - 1];

    let naviagte =   useNavigate();

  
  
  return (
    <div>
                 <div>
                  <Navbar></Navbar>
                 </div>

                 <div className=' mt-10 border border-white h-80  rounded-3xl mb-24  '>

                  <div className='flex  justify-between p-7'>
                          <div>
                          <div className='mt-3 mb-2'>
                             <h1 className='font-syne font-normal text-xl text-[#E2FF66]  '>Good morning 👋</h1>
                          </div>

                            <div className='mt-3 mb-5'>
                               <h1 className='text-4xl font-bold font-syne'>   Welcome back, <br />  <span className='text-[#E2FF66] font-sans ' >{lastUser?.name} </span></h1>
                            </div>

                            <div className='mb-6'>
                              <p className=' font-normal text-gray-400 font-syne'>Discover today's picks — hand-curated products across <br /> electronics, fashion, and more.</p>
                            </div>

                            <div  className='mb-5'> 
                                   
                                   <div className='flex gap-10 '>
                                    <button onClick={()=>naviagte("/main/shop")}  className='bg-[#bde607] text-sm text-black px-8  font-bold rounded-xl py-3 font-syne'>Shop Now</button>
                                    <button  onClick={()=>naviagte("/main/shop")} className='border border-white border-1 px-8 font-normal rounded-xl font-syne'>View All Products</button>
                                   </div>
                            </div>
                     </div>

                     <div className='flex flex-col mt-4 gap-4'>
                                 <div className='bg-[#23280F] h-24  w-52 rounded-xl text-center flex flex-col justify-center mb-4'>
                                      <h1 className='text-[#bde607] font-bold text-2xl font-syne '>20+</h1>
                                      <p className='text-xs font-syne'>Products Available</p>
                                 </div>

                                 <div className='border border-white  h-24 text-center flex flex-col justify-center rounded-xl'>
                                    <h1 className='text-2xl font-syne'>Free</h1>
                                    <p className='font-syne'>Delivery on ₹999+</p>
                                 </div>
                     </div>

                  </div>
                 
                    
                 </div>


                   <div >

                         <div className='flex gap-8    '>

                          <div className='flex items-center gap-8 border border-white px-14 py-6 rounded-2xl'>
                                     <div className=' bg-[#23280F] p-4 rounded-xl'>
                                   <Box />
                                </div>

                                <div>
                                  <h1 className='text-center font-bold font-syne'>0</h1>
                                  <h4 className='text-gray-500 font-syne'>Cart item</h4>
                                  <p className='text-sm text-gray-600 font-syne'>In your bag</p>
                                </div>
                          </div>

                            <div className='flex items-center gap-8 border border-white px-14 py-6 rounded-2xl'>
                                     <div className=' bg-[#665fc0] p-4 rounded-xl'>
                                   <Activity />
                                </div>

                                <div>
                                  <h1 className='font-bold font-syne'>$0.00</h1>
                                  <h4 className='text-gray-500 font-syne'>Cart Value</h4>
                                  <p className='text-sm text-gray-600 font-syne'>Ready to checkout</p>
                                </div>
                          </div>
                       
                            <div className='flex items-center gap-8 border border-white px-14 py-6 rounded-2xl'>
                                     <div className=' bg-[#dbbc82] p-4 rounded-xl'>
                                     <Star />
                                </div>

                                <div>
                                  <h1 className=' font-bold font-syne'>5</h1>
                                  <h4 className='text-gray-500 font-syne'>Top Products</h4>
                                  <p className='text-sm text-gray-600 font-syne'>Highly rated</p>
                                </div>
                          </div>

                            
                            <div className='flex items-center gap-8 border border-white px-14 py-6 rounded-2xl'>
                                     <div className=' bg-[#665fc0] p-4 rounded-xl'>
                                   <Activity />
                                </div>

                                <div>
                                  <h1 className=' font-bold'>6</h1>
                                  <h4 className='text-gray-500'>Categories</h4>
                                  <p className='text-sm text-gray-600'>To explore</p>
                                </div>
                          </div>
                
                         </div>
                   </div>


                   <div className='section-3 mt-10 '>
                           
                           <div className='p-4 flex justify-between items-center' >
                            <h1 className='text-2xl font-syne'>Shop by Category</h1>
                            <p className='flex text-xm cursor-pointer items-center gap-2'>view all  <span><MoveRight /></span> </p>
                           </div>

                           <div className='grid grid-cols-4 gap-6 p-4'>
                                  <div className="mt-6  bg-white text-black p-7 text-center rounded-2xl cursor-pointer hover:translate-y-2 hover:bg-slate-100">
                                           <span>💻</span>
                                             <h4 className='font-syne'>Electronics</h4>
                                             <p className='font-syne'>17 items</p>
                                  </div>

                                  <div className="mt-6  bg-white text-black p-7 text-center rounded-2xl cursor-pointer hover:translate-y-2  hover:bg-slate-100">
                                     <span className='text-2xl'>📦</span>
                                     <h4>Clothing</h4>
                                     <p>2 items</p>
                                  </div>

                                  <div  className="mt-6  bg-white text-black p-7 text-center rounded-2xl cursor-pointer hover:translate-y-2  hover:bg-slate-100">
                                    <span className='text-2xl'>📦</span>
                                    <h4>Furniture</h4>
                                    <p>3 items</p>
                                  </div>

                                  <div className="mt-6  bg-white text-black p-7 text-center rounded-2xl cursor-pointer hover:translate-y-2  hover:bg-slate-100">
                                    <span>📦</span>
                                    <h4>Home</h4>
                                    <p>14 items</p>
                                  </div>

                                  <div className="mt-6  bg-white text-black p-7 text-center rounded-2xl cursor-pointer hover:translate-y-2  hover:bg-slate-100">
                                    <span>📦</span>
                                    <h4>Sports</h4>
                                    <p>8 items</p>
                                  </div>

                                  <div className="mt-6 bg-white text-black p-7 text-center rounded-2xl cursor-pointer hover:translate-y-2  hover:bg-slate-100" >
                                    <span>📦</span>
                                    <h4>Accessories</h4>
                                    <p>6 items</p>
                                  </div>
        
                           </div>
                   </div>


                   <div className='p-8 grid grid-cols-2 gap-10'>

                         <div className="left">
                             <div className='bg-white text-black  rounded-2xl '>
                                  <div className='flex justify-between px-3 mb-8'>
                                       <h1 className='mt-8 text-black text-[20px] flex items-center gap-4 font-bold font-syne '><Star /> Top Rated</h1>
                                       <p className='mt-8 flex gap-2 cursor-pointer text-[#C8F400] font-bold text-xl font-syne' onClick={()=>naviagte("/main/shop")} >see all <MoveRight></MoveRight> </p>
                                  </div>

                                  <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-syne'>$599.99</p>
                                              </div>
                                              </div>

  <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")}>
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>

                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                      <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")} >
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>
  <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")}>
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                       <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer'onClick={()=>naviagte("/main/shop")} >
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                           <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")}>
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                         <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")} >
                                                  <ShoppingCart />
                                              </div>
                                              
                                             </div>
                                       </div>
                                  </div>

                               </div>
                         </div>

                         <div className="right">
                                
                               
 <div className='bg-white text-black  rounded-2xl '>
                                  <div className='flex justify-between px-3 mb-8'>
                                       <h1 className='mt-8  font-bold font-syne'>New Arrivals</h1>
                                       <p className='mt-8 flex gap-2 cursor-pointer font-syne text-[#C8F400]'  onClick={()=>naviagte("/main/shop")} >See all <MoveRight></MoveRight> </p>
                                  </div>

                                  <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                           <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer'onClick={()=>naviagte("/main/shop")} >
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>

                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                          <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")}>
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={40} src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                         <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")}>
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={40} src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>
  <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer'onClick={()=>naviagte("/main/shop")} >
                                                  <ShoppingCart />
                                              </div>
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={50} src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                              <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer'onClick={()=>naviagte("/main/shop")} >
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>


                                    <div>
                                       <div className="first p-4 ">
                                             <div className='border border-black p-4 flex justify-between items-center rounded-2xl'>

                                              <div className='flex  gap-5 items-center'>
                                                           <div>
                                                     <img width={40} src="https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400" alt="" />
                                              </div>
                                              <div>
                                                 <p className='text-[#C8F400] font-bold'>$599.99</p>
                                              </div>
                                              </div>

                                               <div className='hover:bg-[#C8F400] p-2 rounded-2xl cursor-pointer' onClick={()=>naviagte("/main/shop")}>
                                                  <ShoppingCart />
                                              </div>
                                           
                                              
                                             </div>
                                       </div>
                                  </div>

                               </div>
                               
                              
                         </div>
                   </div>


                   <div className='mb-20'>
                           <div>
                                  <div className="first-box  flex justify-between p-5">

                                    <div className='flex gap-6 items-center border px-20 rounded-2xl py-7 border-white'>
                                               <div>
                                                 <Zap></Zap>
                                              </div>

                                              <div>
                                                  <h4 className='font-syne'>Fast Delivery</h4>
                                                  <p className='font-syne' >Same-day on select items</p>
                                              </div>
                                    </div>

                                       <div className='flex items-center gap-7 border px-20 rounded-2xl py-7 border-white'>
                                               <div>
                                                    <ShieldCheck />

                                              </div>

                                              <div>
                                                  <h4 className='font-syne'>Secure Payments</h4>
                                                  <p className='font-syne'>100% encrypted checkout</p>
                                              </div>
                                    </div>



                                       <div className='flex gap-6 items-center border px-20 rounded-2xl py-7 border-white'>
                                               <div>
                                                   <Tag />
                                              </div>

                                              <div>
                                                  <h4 className='font-syne'>Best Prices</h4>
                                                  <p className='font-syne'>Price-match guarantee</p>
                                              </div>
                                    </div>
                                              
                                      
                                  </div>
                           </div>
                   </div>

                   <hr />


                   <div>
                        <div className='flex flex-col justify-center items-center mt-9 mb-4' >
                               <h1 className='text-[#C8F405] text-xl mb-3 font-syne'>SkyMart</h1>
                               <p className='text-sm text-gray-500 font-syne'>© 2026 SkyMart • Built with React + Redux + TanStack Query</p>
                        </div>
                   </div>
    </div>

  
  )
}

export default Homepage