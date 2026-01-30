import React from 'react'
import { Button, Divider } from '@mantine/core';
import { Link } from 'react-router-dom';
import { IconBookmark, IconBookmarkFilled, IconCalendarMonth, IconClockHour3 } from '@tabler/icons-react';

      
const Card1= (props:any) => {
  return (
    <Link to="/jobs" className="bg-gray-700 p-4 w-72 flex flex-col gap-3 rounded-xl hover:shadow-[0_0_5px_1px_yellow] !shadow-yellow-500 transition duration-300 ease-in-out ">
      
      {/* Top Section */}
      <div className="flex justify-between">
        
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-gray-900 rounded-md">
            <img 
              className="h-7" 
              src={`/icons/${props.companyLogo}.png`}  
              alt="logo"
            />
          </div>

          <div>
            <div className="font-semibold">{props.Jobtitle}</div>
            <div className="text-xs text-gray-300">
              {props.company} • {props.applications} Applications
            </div>
          </div>
        </div>

        {props.saved?<IconBookmarkFilled className="cursor-pointer text-yellow-300" stroke={1.5} />:<IconBookmark className="cursor-pointer text-yellow-300" stroke={1.5} />}
      </div>

      {/* Tags */}
      <div className="flex gap-2 [&>div]:py-1 [&>div]:px-2 [&>div]:bg-gray-800 [&>div]:text-yellow-500 [&>div]:rounded text-xs">
        <div>{props.experience}</div>
        <div>{props.JobType}</div>
        <div>{props.location}</div>
      </div>

      {/* Description */}
      <p className="line-clamp-3 !text-xs text-justify !text-gray-400">
        {props.description}
      </p>

      <Divider size="xs" mx="md" />

      {/* Bottom Section */}
      <div className="flex justify-between">
        <div className="font-semibold text-gray-300">
          ₹ {props.package}
        </div>
        <div className="flex gap-1 text-xs items-center">
          <IconClockHour3 className="h-5 w-5" stroke={1.5} />
        {props.applied?"Applied":props.offered?"Interviewed":"Posted"}  {props.postdatedago} days ago
        </div>
      </div>
      {props.offered || props.interviewing && <Divider size="xs" mx="md" />}
      {
        props.offered && <div className='flex gap-2'>
           <Button variant="outline" fullWidth>
                       Accept
                      </Button>
                       <Button variant="light" fullWidth>
                                   Reject
                                  </Button>

        </div>
      }
      {
        props.interviewing && <div className="flex gap-1 rext-gray-200 text-sm items-center">
         <IconCalendarMonth  className="text-yellow-400 w-5 h-5" stroke={1.5}/>Sun, 25 Augest &bull;<span className='text-gray-300'>10:00 AM</span> 
         </div>
      }
      </Link>
  );
};

export default Card1