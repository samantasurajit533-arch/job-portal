import { Divider } from '@mantine/core'
import React from 'react'
import SerchBar from '../FindTalentPage/SerchBar'
import Talent from '../FindTalentPage/Talent'

const FindTalentPage = () => {
  return (
    <div className="min-h-[90vh] bg-gray-800 font-['poppins']">
      <Divider size="xs" mx="md"/>
      <SerchBar/>
       <Divider size="xs" mx="md"/>
       <Talent></Talent>
      </div>
  )
}

export default FindTalentPage