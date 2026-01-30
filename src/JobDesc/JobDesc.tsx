import { ActionIcon, Button, Divider } from '@mantine/core'
import { IconBookmark } from '@tabler/icons-react'
import React from 'react'
import { Link } from 'react-router-dom'
import card from '../data/JobDesc'
import skills from '../data/skills'

const JobDesc = (props:any) => {
  return (
    <>
      <div className="w-2/3">
        {/* Header */}
        <div className="flex justify-between">
          <div className="flex gap-2 items-center">
            <div className="p-3 bg-gray-800 rounded-xl">
              <img
                className="h-14"
                src="Google2.png"
                alt="logo"
              />
            </div>

            <div>
              <div className="font-semibold text-2xl">
                Frontend Developer
              </div>
              <div className="text-lg text-gray-300">
                Google • 12 days ago • 25 Applications
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 items-center">
            <Link to="/apply-job">
              <Button color="yellow" size="sm" variant="light">
                {props.edit?"Edit":"Apply"}
              </Button>
            </Link>
           {props.edit?<Button color="red.5" size="sm" variant="outline">Delete</Button>: <IconBookmark className="cursor-pointer text-yellow-300" />}
          </div>
        </div>

        <Divider my="xl" />

        {/* Job Details */}
        <div className="flex  justify-between gap-6">
          {card.map((item: any, index: number) => (
            <div
              key={index}
              className="flex flex-col items-center gap-1"
            >
              <ActionIcon
                color="yellow"
                className="!h-12 !w-12"
                variant="light"
                radius="xl"
              >
                <item.icon
                  className="h-4/5 w-4/5"
                  style={{ width: '70%', height: '70%' }}
                  stroke={1.5}
                />
              </ActionIcon>

              <div className="text-gray-300">{item.name}</div>
              <div className="font-semibold">{item.value}</div>
            </div>
          ))}
        </div>

        <Divider my="xl" />
        <div>
          <div className='text-xl font-semibold mb-5'>Required Skills</div>
          <div className='flex flex-wrap gap-2'>
            {
              skills.map((item,index)=><ActionIcon key={index}
                color="yellow"
                className="!h-fit font-medium !text-sm !w-fit"
                variant="light"
                p="xs"
                radius="xl"
              >{item}</ActionIcon>)
              }
          </div>
        </div>
         <Divider my="xl" />
         <div>
  <div className="text-xl font-semibold mb-5">About Job</div>
  <div className="text-sm font-medium">
    Lorem ipsum dolor sit amet consectetur adipisicing elit.
    Inventore deserunt officiis porro impedit molestias consequuntur
    asperiores? Voluptatibus quod magni repellat.
  </div>
</div>

<div className="mt-8">
  <div className="text-xl font-semibold mb-5">
    Qualification & Skill Set
  </div>

  <ul className="list-disc list-inside text-sm font-medium space-y-2">
    <li>Bachelor’s degree in Computer Science / IT or related field</li>
    <li>Strong knowledge of JavaScript and React.js</li>
    <li>Experience with HTML, CSS, and Tailwind CSS</li>
    <li>Basic understanding of REST APIs</li>
    <li>Familiarity with Git and GitHub</li>
    <li>Good problem-solving and communication skills</li>
  </ul>
</div>
 <Divider my="xl" />

  <div>
    
  <div className="text-xl font-semibold mb-5">
  About Company
</div>
 <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <div className="p-3 bg-gray-800 rounded-xl">
              <img
                className="h-14"
                src="Google2.png"
                alt="logo"
              />
            </div>

            <div>
              <div className="font-semibold text-2xl">
                 Google
              </div>
              <div className="text-lg text-gray-300">
                10K+ Employess
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 items-center">
            <Link to="/Company">
              <Button color="yellow" size="sm" variant="light">
               Company Page
              </Button>
            </Link>
          </div>
        </div>
        <div>
           Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta quibusdam voluptates, similique corporis quia quae aspernatur molestias explicabo iusto dolore necessitatibus, totam odit veniam. Eius iure culpa sequi nisi. Repellat corrupti nemo, dolores ipsa maiores temporibus porro earum cumque dolore pariatur nulla soluta, quidem animi debitis? Enim tenetur deleniti consequuntur.
          </div>

 </div>

      </div>
    </>
  )
}

export default JobDesc
