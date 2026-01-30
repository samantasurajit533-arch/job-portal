import { Anchor, Button, Checkbox, PasswordInput, TextInput } from '@mantine/core'
import { IconAt } from '@tabler/icons-react'
import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  return (<div className='w-1/2 px-20 flex flex-col justify-center gap-3'>
    <div className='text-2xl font-semibold'>Create Account</div>
    <TextInput withAsterisk
      label="Full Name"
      placeholder="Your Name"
    />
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
     <PasswordInput withAsterisk
      label="Confrom Password"
      placeholder=" Confrom Password"
    />
     <Checkbox autoContrast
      color='yellow'
      label={<> I accept {' '}<Anchor className='text-yellow-300'>term  & conditions</Anchor></>}
    />
     <Button color='yellow' autoContrast variant="filled">Sign up</Button>
     <div className='mx-auto'>
      Have an account? <Link to="/login" className="text-yellow-300 hover:underline">Login</Link>
     </div>
  </div>
  )
}

export default SignUp