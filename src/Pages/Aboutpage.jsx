import React from 'react'
import Navbar from '../Components/Navbar'
import { Zap,Box,Users,Star,BusFront,ShieldCheck ,MoveRight} from 'lucide-react'

const Aboutpage = () => {
  return (
    <div>
       
       <Navbar></Navbar>
              
              <section className=' flex justify-center flex-col mt-10'>

                <div className='flex justify-center flex-col'>
                           <div className='text-center flex justify-center  mb-8'>
                                  <Zap></Zap>
                           </div>

                           <div>
                                 <h1 className='text-5xl font-normal text-center mb-6'>About <span className='text-[#C6F100]'>SkyMart</span> </h1>
                           </div>

                            <div>
                               <p className='text-center text-[#636363] text-xl mb-11'>SkyMart is a next-generation e-commerce platform built to make online <br /> shopping fast, fair, and enjoyable — for everyone.</p>
                           </div>

                          
                </div>


                <div className="flex justify-center gap-10 mb-14">

             

                   <div className='flex  justify-between' >
                        <div className='border border-white w-56 h-40 p-11  rounded-2xl'>
                                <div className='flex justify-center mb-2 ' >
                                 <Box></Box>
                                </div>

                                <div>
                                  <h1 className='text-center text-2xl mb-1  font-serif'>20K+</h1>
                                </div>
                                <div>
                                  <p className='text-center text-gray-500'>Products</p>
                                </div>
                        </div>
                   </div>

                     <div className='flex  justify-between' >
                        <div className='border border-white w-56 h-40 p-11  rounded-2xl'>
                                <div className='flex justify-center mb-2 ' >
                                 <Users />
                                </div>

                                <div>
                                  <h1 className='text-center text-2xl mb-1  font-serif'>50K+

</h1>
                                </div>
                                <div>
                                  <p className='text-center text-gray-500'>Happy Customers</p>
                                </div>
                        </div>
                   </div>


                     <div className='flex  justify-between' >
                        <div className='border border-white w-56 h-40 p-11  rounded-2xl'>
                                <div className='flex justify-center mb-2 ' >
                                <Star></Star>
                                </div>

                                <div>
                                  <h1 className='text-center text-2xl mb-1  font-serif'>4.9</h1>
                                </div>
                                <div>
                                  <p className='text-center text-gray-500'>Products</p>
                                </div>
                        </div>
                   </div>



                     <div className='flex  justify-between' >
                        <div className='border border-white w-56 h-40 p-11  rounded-2xl'>
                                <div className='flex justify-center mb-2 ' >
                                 <BusFront />
                                </div>

                                <div>
                                  <h1 className='text-center text-2xl mb-1  font-serif'>99%</h1>
                                </div>
                                <div>
                                  <p className='text-center text-gray-500'>Avg. Rating</p>
                                </div>
                        </div>
                   </div>

                      </div>

                      <div className='mb-6'>
                           <div className='flex justify-center '>

                                  <div className='border border-white rounded-2xl border-2 w-[66rem] py-10'>
                                             
                                              <div>
                                                <h1 className='text-2xl mb-5  px-2'>Our Story</h1>
                                              </div>

                                              <div>
                                                 <p className='p-2 mb-3 text-gray-500 '>SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves: <br /> what if shopping online was actually enjoyable? <br />    </p>
                                                 <p className='p-2 mb-2 text-gray-500'> Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday essentials — all at prices that don't require a second mortgage. </p>
                              
                                                  <p className='p-2  text-gray-500'>   We're still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.</p>                                              

                                              </div>
                                  </div>
                           </div>
                      </div>

                      <div className='mb-24'>

                                       <div>
                                                     <div className='text-center mb-10'>
                                                       <h1 className='text-2xl'>What We Stand For</h1>
                                                     </div>

                                                     <div className='flex justify-center'>
                                                                  <div className='grid grid-cols-2 gap-5' >

                                                      <div className='border border-white border-1 w-[26rem] rounded-xl flex'>
                                                             <div className='p-4'>
                                                                         <ShieldCheck />
                                                                  </div>

                                                                  <div className='p-3'>
                                                                     <h1>Trust</h1>
                                                                     <p className='text-gray-600'>Every product is verified for quality and authenticity <br /> before listing.</p>
                                                                  </div>

                                                      </div>

                                                        <div className='border border-white border-1 w-[26rem] rounded-xl flex '>
                                                             <div className='p-4'>
                                                                         <ShieldCheck />
                                                                  </div>
                                                                  <div className='p-3'>
                                                                     <h1>Trust</h1>
                                                                     <p className='text-gray-600'>Every product is verified for quality and authenticity <br /> before listing.</p>
                                                                  </div>

                                                      </div>

                                                        <div className='border border-white border-1 w-[26rem] rounded-xl flex '>
                                                             <div className='p-4'>
                                                                         <ShieldCheck />
                                                                  </div>
                                                                  <div className='p-3'>
                                                                     <h1>Trust</h1>
                                                                     <p className='text-gray-600'>Every product is verified for quality and authenticity <br /> before listing.</p>
                                                                  </div>

                                                      </div>


  <div className='border border-white border-1 w-[26rem] rounded-xl flex '>
                                                             <div className='p-4'>
                                                                         <ShieldCheck />
                                                                  </div>
                                                                  <div className='p-3'>
                                                                     <h1>Trust</h1>
                                                                     <p className='text-gray-600'>Every product is verified for quality and authenticity <br /> before listing.</p>
                                                                  </div>

                                                      </div>


                                                   
                                                             
                                                     </div>
                                                     </div>

                                                   
                                       </div> 
                      </div>

                      <section className='mb-20'> 
                             <div>
                                         <div>
                                              <h1 className='text-center mb-10 text-3xl'>Meet the Team</h1>
                                         </div>

                                         <div className='flex justify-evenly'>

                                           <div className='border border-white w-60 text-center p-5 rounded-2xl'>
                                              <div className='flex justify-center '> 
                                                <h1 className='bg-[#C8F400] text-2xl mb-3 py-4 rounded-2xl w-16'>A</h1>
                                              </div>
                                              <div>
                                                <h4>Aryan Shah</h4>
                                                <p className='text-gray-600'>Founder & CEO</p>
                                              </div>
                                         </div>
                                         
                                            <div className='border border-white w-60 text-center p-5 rounded-2xl'>
                                              <div className='flex justify-center '> 
                                                <h1 className='bg-[#A855F7] text-2xl mb-3 py-4 rounded-2xl w-16'>R</h1>
                                              </div>
                                              <div>
                                                <h4>Rohan Verma</h4>
                                                <p className='text-gray-600'>Lead Engineer</p>
                                              </div>
                                         </div>



   <div className='border border-white w-60 text-center p-5 rounded-2xl'>
                                              <div className='flex justify-center '> 
                                                <h1 className='bg-[#3B82F6] text-2xl mb-3 py-4 rounded-2xl w-16'>p</h1>
                                              </div>
                                              <div>
                                                <h4>Priya Mehta</h4>
                                                <p className='text-gray-600'>Head of Product</p>
                                              </div>
                                         </div>




   <div className='border border-white w-60 text-center p-5 rounded-2xl'>
                                              <div className='flex justify-center '> 
                                                <h1 className='bg-[#F43F5E] text-2xl mb-3 py-4 rounded-2xl w-16'>S</h1>
                                              </div>
                                              <div>
                                                <h4>Sneha Kapoor</h4>
                                                <p className='text-gray-600'>Design Director</p>
                                              </div>
                                         </div>





                                         

                                         </div>

                                       
                             </div>
                      </section>

                      <section>
                           <div>
                                <div>
                                          <div className='flex  justify-center   '>

                                            <div className=' w-[70rem] border border-gray-400 py-11 rounded-2xl '>
                                                        <div className='text-center mb-3'>
                                                  <h1 className='text-3xl font-serif'>Ready to shop?</h1>
                                                 </div>

                                                 <div className='text-center mb-9'>
                                                    <p className='text-gray-600'>Explore thousands of products at unbeatable prices.</p>
                                                 </div>

                                                 <div className='flex gap-5 justify-center' >
                                                         <button className='bg-[#C8F400] text-black font-serif text-xl px-5 py-3 rounded-2xl'>Browser Products</button>
                                                        
                                                 </div>
                                            </div>
                                             
                                          </div>
                                </div>
                           </div>
                      </section>



                          
              </section>
      </div>
  )
}

export default Aboutpage