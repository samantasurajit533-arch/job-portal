import { Anchor, Button, Checkbox, PasswordInput, TextInput } from '@mantine/core'
import { IconAt } from '@tabler/icons-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className='w-1/2 px-20 flex flex-col justify-center gap-3'>
    <div className='text-2xl font-semibold'>Create Account</div>
    <TextInput withAsterisk
        leftSectionPointerEvents="none"
        leftSection={ <IconAt size={16} />}
        label="Email"
        placeholder="Your email"
      />
      <PasswordInput withAsterisk
      label=" Password"
      placeholder="Password"
    />
     <Button color='yellow' autoContrast variant="filled">Sign up</Button>
     <div className='mx-auto'>
     Don't have an account? <Link to="/sign-up" className="text-yellow-300 hover:underline">SignUp</Link>
     </div>
     </div>
    
  )
}

export default Login