import React from 'react'
import Short from '../Findjobs/Short'
import talents from '../data/TentsData'
import TalentCard from '../FindTalentPage/TalentCard'
import { similarCompanies } from '../data/CompanyData'
import CompanyCard from './CompanyCard'

const Smilarcompany = () => {
  return (
    <div className='w-1/4'>
      <div className='text-xl font-semibold mb-5 ml-25 text-yellow-300'>Similar Companies</div>

      <div className='flex flex-col  flex-wrap gap-5'>
         {similarCompanies.map((comany, index) => (
          <CompanyCard key={index} {...comany} />
        ))}
      </div>
    </div>
  )
}

export default Smilarcompany
