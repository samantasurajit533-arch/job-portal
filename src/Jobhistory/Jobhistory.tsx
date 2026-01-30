import { Card, Tabs } from '@mantine/core'
import React from 'react'
import jobList from '../data/jobData'
import Card1 from './Card'

const Jobhistory = () => {
  return (
    <div className=''>
      <div className="text-2xl font-semibold mb-5">Job History</div>
      <div>
        <Tabs variant="outline" radius="lg" defaultValue="about">
      <Tabs.List
  className="[&_button]:!text-lg font-semibold [&_button[data-active='true']]:text-yellow-400" 
>

        <Tabs.Tab value="applied">Applied</Tabs.Tab>
        <Tabs.Tab value="saved">Saved</Tabs.Tab>
        <Tabs.Tab value="offered">Offered</Tabs.Tab>
        <Tabs.Tab value="interviewing">Interviewing</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="applied">
        <div className='flex mt-10 flex-wrap gap-20'>
 {
      jobList.map((job, index) => <Card1 key={index} {...job} applied/>)
    //sprate operater ..job 
    }
    </div>
      </Tabs.Panel>
      <Tabs.Panel value="saved">
        <div className='flex mt-10 flex-wrap gap-20'>
 {
      jobList.map((job, index) => <Card1 key={index} {...job} saved/>)
    //sprate operater ..job 
    }
    </div>
      </Tabs.Panel>
       <Tabs.Panel value="offered">
        <div className='flex mt-10 flex-wrap gap-20'>
 {
      jobList.map((job, index) => <Card1 key={index} {...job} offered />)
    //sprate operater ..job 
    }
    </div>
       </Tabs.Panel>
       <Tabs.Panel value="interviewing">
         <div className='flex mt-10 flex-wrap gap-20'>
 {
      jobList.map((job, index) => <Card1 key={index} {...job}  interviewing/>)
    //sprate operater ..job 
    }
    </div>
       </Tabs.Panel>
    </Tabs>
      </div>
      </div>



  )
}

export default Jobhistory