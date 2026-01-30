import React from 'react'

const ExpCard = (props:any) => {
  return (
    <div  className='flex flex-col gap-2'>
      {/* left Section */}
      <div className="flex justify-between">
        
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-gray-900 rounded-md">
            <img 
              className="h-7" 
              src={`${props.company}.png`}  
              alt="logo"
            />
          </div>

          <div className='flex flex-col '>
            <div className="font-semibold">{props.title}</div>
            <div className="text-sm text-gray-300">{props.company}
               &bull; {props.location}
            </div>
          </div>
        </div>

        <div className='text-sm text-gray-300'>
          {props.startDate}-{props.endDate}
        </div>
      </div>
      <div className='text-sm text-gray-300 text-justify'>
        {props.description}
      </div>
      </div>
  )
}

export default ExpCard