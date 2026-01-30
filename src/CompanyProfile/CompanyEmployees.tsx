import React from 'react'
import TalentCard from '../FindTalentPage/TalentCard'
import { similarCompanies } from '../data/CompanyData'
import talents from '../data/TentsData'

const CompanyEmployees = () => {
  return (
      <div className="mt-10 flex flex-wrap gap-10">
        {talents.slice(0, 5).map((talent, index) => (
          <TalentCard key={index} {...talent} />
        ))}
      </div>
  )
}

export default CompanyEmployees