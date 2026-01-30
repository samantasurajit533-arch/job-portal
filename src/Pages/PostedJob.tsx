import { Divider } from '@mantine/core';
import React from 'react'
import Company from '../CompanyProfile/Company';
import Smilarcompany from '../CompanyProfile/Smilarcompany';
import PostedJob1 from '../PostedJob.tax/PostedJob1';
import PostedJobDesc from '../PostedJob.tax/PostedJobDesc';

const PostedJob = () => {
  return (
    <div className="min-h-[90vh] bg-gray-800 font-['Poppins'] px-0.5">
      
      <Divider size="xs" mx="md" />
      <div className='flex gap-3 '>
        <PostedJob1/>
        <PostedJobDesc/>
      </div>

      
      </div>
  )
}

export default PostedJob