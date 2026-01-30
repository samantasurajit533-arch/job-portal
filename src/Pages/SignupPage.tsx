
import { Divider } from '@mantine/core'
import { IconBriefcaseFilled, IconStackFilled } from '@tabler/icons-react'
import React from 'react'
import SignUp from '../SignUPLogin/SignUp'
import Login from '../SignUPLogin/Login'

const SignupPage = () => {
  return <>
     <div className="min-h-[90vh] bg-gray-700 font-['Poppins'] overflow-hidden ">
          <div className='w-[100vw] h-[100vh] flex [&*]:flex-shrink-0'>
            <Login/>
          <div className='w-1/2 flex items-center py-20 h-full rounded-r-[200px] bg-gray-800  gap-5 justify-center flex-col'>
  <div className="flex items-center gap-3 text-2xl font-bold">
        <IconStackFilled className="h-10 w-10 text-yellow-400" />
        <div><span className="text-yellow-400  text-6xl font-semibold">JobStack</span></div>
      </div>
      <div className='text-2xl text-gray-300 font-semibold'>Find The made for you</div>

          </div>
 <SignUp/>
          </div>
         
          
          </div>
          </>
          }


export default SignupPage