import { Avatar, Button, Divider, Tabs } from '@mantine/core'
import { IconBriefcase, IconMapPin } from '@tabler/icons-react'
import React from 'react'
import AboutComp from './AboutComp'
import CompanyJob from './CompanyJob'
import CompanyEmployees from './CompanyEmployees'


const Company = () => {
  return (

   <div className="w-3/4">
      <div className="relative ">

        {/* Background Image */}
        <img
          src="/profile-background.jpg"
          alt="Profile background"
          className="w-full h-52 object-cover rounded-t-3xl"
        />

        {/* comany Image */}
        <img
          src="/Google2.png"
          alt="Profile avatar"
          className="absolute left-6 -bottom-1/4 bg-gray-800  p-2 w-36 h-36 rounded-3xl left-5"
        />
      </div>

      <div className="px-3 mt-12">
        <div className="text-3xl font-semibold flex justify-between">
          Google
           <Avatar.Group>
      <Avatar src="avatar1.png" />
      <Avatar src="avatar.png" />
      <Avatar src="avatar2.png" />
      <Avatar>+10k</Avatar>
    </Avatar.Group>
        </div>


        <div className="flex gap-1 text-xl items-center text-gray-400">
          <IconMapPin className="h-4 w-4" stroke={1.5} />
          Mumbai,India
        </div>
      </div>

      <Divider mx="xs" size="xs" my="xl" />
      <div className="">
        <Tabs variant="outline" radius="lg" defaultValue="about">
      <Tabs.List
  className="[&_button]:!text-lg font-semibold [&_button[data-active='true']]:text-yellow-400" 
>

        <Tabs.Tab value="about">About</Tabs.Tab>
        <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
        <Tabs.Tab value="employees">Employees</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="about"><AboutComp/></Tabs.Panel>
      <Tabs.Panel value="jobs"><CompanyJob/></Tabs.Panel>
       <Tabs.Panel value="employees"><CompanyEmployees/></Tabs.Panel>
    </Tabs>
      </div>
      </div>
  )
}

export default Company