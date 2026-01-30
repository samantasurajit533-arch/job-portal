import { Button, Divider } from '@mantine/core';
import React from 'react'

import { Link } from 'react-router-dom';
import { IconArrowLeft } from '@tabler/icons-react';
import PostJob from '../PostJob/PostJob';
import PostedJobDesc from '../PostedJob.tax/PostedJobDesc';

const PostJobPage = () => {
    return (
    <div className="min-h-screen bg-gray-800 font-['Poppins'] py-0.5">
       <Link className="my-4 inline-block" to="/jobs">
        <Button
          leftSection={<IconArrowLeft size={20} />}
          color="yellow"
          variant="light"
          fullWidth
        >Back
        </Button>
      </Link>
      <PostJob/>
      </div>
  );
}

export default PostJobPage;