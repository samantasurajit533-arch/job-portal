import React from 'react'
import Short from './Short';
import JobCard from './JobCard';
import jobList from '../data/jobData';

const Jobs = () => {
  return <div className='px-5 py-5'>
    <div className='flex justify-between'>
      <div>Recommended Jobs</div>
      <Short></Short>
    </div>
    <div className='mt-10 flex flex-wrap gap-20'>
    {
      jobList.map((job, index) => <JobCard key={index} {...job} />)
    //sprate operater ..job {...job}
    }
    </div>

  </div>

}

export default Jobs;
