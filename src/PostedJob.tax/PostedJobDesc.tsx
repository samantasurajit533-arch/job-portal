import { Badge, Tabs } from '@mantine/core'
import React from 'react'
import JobDesc from '../JobDesc/JobDesc'
import TalentCard from '../FindTalentPage/TalentCard'
import talents from '../data/TentsData'

const PostedJobDesc = () => {
  return (
    <div className="mt-5 w-3/4 px-5">
      
      {/* Title */}
      <div className="text-2xl font-semibold flex items-center gap-2">
        Software Engineer
        <Badge variant="light" color="yellow">Active</Badge>
      </div>

      {/* Company */}
      <div className="font-medium text-gray-300">New Work, US</div>

      {/* Tabs */}
      <Tabs variant="outline" radius="lg" defaultValue="overview" className="mt-5">
        
        <Tabs.List
          className="
  [&_button]:!text-lg 
  font-semibold 
  [&_button[data-active]]:text-yellow-400
"

        >
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="applications">Applicants</Tabs.Tab>
          <Tabs.Tab value="invited">Invited</Tabs.Tab>
        </Tabs.List>

        {/* Overview */}
        <Tabs.Panel value="overview" className="[&>div]:w-full mt-4">
          <JobDesc edit />
        </Tabs.Panel>

        {/* Applicants */}
        <Tabs.Panel value="applications" className="mt-4">
         <div className="mt-10 flex flex-wrap gap-5">
  {talents.slice(0, 8).map((talent, index) => (
    <TalentCard key={index} {...talent} posted />
  ))}
</div>

        </Tabs.Panel>

        {/* Invited */}
        <Tabs.Panel value="invited" className="mt-4">
          <div className="mt-10 flex flex-wrap gap-5 justify-around">
  {talents.slice(0, 8).map((talent, index) => (
    <TalentCard key={index} {...talent} invited />
  ))}
</div>
        </Tabs.Panel>

      </Tabs>
    </div>
  )
}

export default PostedJobDesc
