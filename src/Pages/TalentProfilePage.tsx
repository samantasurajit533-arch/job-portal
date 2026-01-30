import { Button, Divider } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import React from 'react';
import { Link } from 'react-router-dom';

import Profile from '../TalentProfile/Profile';
import ProfileData from '../data/ProfileData';
import RecommendTalent from '../TalentProfile/RecommendTalent';
const TalentProfilePage = () => {
  return (
    <div className="min-h-screen bg-gray-800 font-['Poppins'] p-4">
      
      <Divider size="xs" mx="md" />

      <Link className="my-4 inline-block" to="/find-talent">
        <Button
          leftSection={<IconArrowLeft size={20} />}
          color="yellow"
          variant="light"
          fullWidth
        >
          Back
        </Button>
      </Link>

      <div className="flex px-5">
        {/* ✅ PASS DATA AS PROPS */}
        <Profile {...ProfileData} />
        <RecommendTalent/>
      </div>

    </div>
  );
};

export default TalentProfilePage;
