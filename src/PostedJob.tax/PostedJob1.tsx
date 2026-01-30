import { Tabs } from '@mantine/core'
import React from 'react'
import PostedJobcard from './PostedJobcard'
import activeJobs from '../data/activeJobs'

const PostedJob1= () => {
  return (<div className='w-1/6 mt-5'>
    <div className="text-2xl font-semibold ml-5">Jobs</div>
    <div className='mt-2'>
      <Tabs  autoContrast variant="pills"  defaultValue="active">
   <Tabs.List className="[&_button[aria-selected='false']]:bg-gray-700 font-medium ml-2">
        <Tabs.Tab value="active">Active [4]</Tabs.Tab>
        <Tabs.Tab value="draft">Draft [1]</Tabs.Tab>
       
      </Tabs.List>

      <Tabs.Panel value="active">
        <div className='flex flex-col gap-5 mt-5 ml-2'>
      {
  activeJobs.map((item, index) => (
    <PostedJobcard key={index} {...item} />
  ))
}</div>
      </Tabs.Panel>
      <Tabs.Panel value="draft">
      s
      </Tabs.Panel>
       
    </Tabs>
    </div>
</div>
   
  )
}

export default PostedJob1