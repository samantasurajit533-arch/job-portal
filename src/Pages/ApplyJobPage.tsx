import { Button, Divider } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import React from 'react'
import { Link } from 'react-router-dom';
import ApplyJobComp from '../ApplyJob/ApplyJobComp';

const ApplyJobPage = () => {
   return (
    <div className="min-h-screen bg-gray-800 font-['Poppins'] py-0.5">
      <Divider size="xs" mx="md" />
        <Link className="my-4 inline-block" to="/jobs">
        <Button
          leftSection={<IconArrowLeft size={20} />}
          color="yellow"
          variant="light"
          fullWidth
        >Back
        </Button>
      </Link>
      <ApplyJobComp/>
      
      </div>
  );
}

export default ApplyJobPage