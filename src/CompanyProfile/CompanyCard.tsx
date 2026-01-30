import { ActionIcon } from '@mantine/core'
import { IconBookmark, IconExternalLink } from '@tabler/icons-react'
import React from 'react'

const CompanyCard = (props:any) => {
  return (
    <div>
       <div className="flex justify-between bg-gray-700 items-center rounded-lg p-2">
        
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-gray-900 rounded-md">
            <img 
              className="h-7" 
              src={`/icons/${props.name}.png`}  
              alt="logo"
            />
          </div>

          <div>
            <div className="font-semibold">{props.name}</div>
            <div className="text-xs text-gray-300">
              {props.employees} Employess
            </div>
          </div>
        </div>
        <ActionIcon color='yellow' variant='subtle'>
          <IconExternalLink></IconExternalLink>
        </ActionIcon>
      </div>
    </div>
  )
}

export default CompanyCard