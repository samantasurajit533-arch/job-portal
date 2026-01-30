import React from 'react'

const PostedJobcard = (props:any) => {
  return (<div className='bg-gray-700 rounded-xl p-2 border-l-2 border-l-yellow-400'>
      <div className='text-sm font-semibold'>{props.jobtitle}</div>
      <div className='text-xs  text-gray-300 font-medium'>{props.location}</div>
      <div  className='text-xs  text-gray-300 font-medium'>{props.posted}</div>
    </div>
  )
}

export default PostedJobcard