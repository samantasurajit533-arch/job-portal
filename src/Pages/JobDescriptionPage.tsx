import { Button, Divider } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import React from 'react'
import { Link } from 'react-router-dom';
import JobDesc from '../JobDesc/JobDesc';
import RecommendedJob from '../JobDesc/RecommendedJob';

const JobDescriptionPage = () => {
  return <>
    
    <div className="min-h-screen bg-gray-800 font-['Poppins'] p-1">
      
      <Divider size="xs" mx="md" />

      <Link className="my-4 inline-block" to="/find-jobs">
        <Button
          leftSection={<IconArrowLeft size={20} />}
          color="yellow"
          variant="light"
          fullWidth
        >
          Back
        </Button>
      </Link>

      <div className="flex gap-5 justify-around">
        <JobDesc/>
        <RecommendedJob/>
      </div>

    </div>
    </>
};

export default JobDescriptionPage