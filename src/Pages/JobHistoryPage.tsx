import { Divider } from '@mantine/core'
import React from 'react'
import Jobhistory from '../Jobhistory/Jobhistory'

const JobHistoryPage = () => {
  return (
    <div className="min-h-[90vh] bg-gray-800 font-['Poppins'] px-0.5">
      
      <Divider size="xs" mx="md" />
      <div className=' my-5'>
        <Jobhistory/>
      </div>

      
      </div>
  )
}

export default JobHistoryPage