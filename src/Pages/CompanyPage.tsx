import { Button, Divider } from '@mantine/core'
import { IconArrowLeft } from '@tabler/icons-react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Company from '../CompanyProfile/Company';
import Smilarcompany from '../CompanyProfile/Smilarcompany';

function CompanyPage() {
  const navigate=useNavigate();
  return (
    <div className="min-h-[90vh] bg-gray-800 font-['Poppins'] p-4">
      
      <Divider size="xs" mx="md" />

      
        <Button className='h-10 w-12 mt-2'
          leftSection={<IconArrowLeft size={20} />}
          color="yellow"
          onClick={()=>{
            navigate(-1);
          }}
          variant="light"
        >
          Back
        </Button>
        <div className='flex gap-5'>
        <Company/>
        <Smilarcompany/>
        </div>
      </div>
  )
}

export default CompanyPage