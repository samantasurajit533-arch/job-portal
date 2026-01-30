import React from 'react'
import jobList from '../data/jobData'
import JobCard from '../Findjobs/JobCard'

const CompanyJob = () => {
  return (
  <div className='mt-10 flex flex-wrap gap-20'>
    {
      jobList.map((job, index) => <JobCard key={index} {...job} />)
    //sprate operater ..job 
    }
    </div>
  )
}

export default CompanyJob