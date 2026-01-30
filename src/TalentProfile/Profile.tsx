import { Button, Divider } from '@mantine/core';
import { IconBriefcase, IconMapPin } from '@tabler/icons-react';
import React from 'react';
import ExpCard from './ExpCard';
import Cartification from './Cartification';

const Profile = (props: any) => {
  return (
    <div className="w-2/3">
      <div className="relative w-full">

        {/* Background Image */}
        <img
          src="/profile-background.jpg"
          alt="Profile background"
          className="w-full h-52 object-cover rounded-t-2xl"
        />

        {/* Avatar Image */}
        <img
          src="/avatar1.png"
          alt="Profile avatar"
          className="absolute left-6 -bottom-7 w-40 h-40 rounded-full border-8 border-gray-900 shadow-xl"
        />
      </div>

      <div className="px-3 mt-7">
        <div className="text-3xl font-semibold flex justify-between">
          {props.name}
          <Button color="yellow" variant="light">Message</Button>
        </div>

        <div className="flex text-xl gap-1 items-center">
          <IconBriefcase className="h-4 w-4" stroke={1.5} />
          {props.role} &bull; {props.company}
        </div>

        <div className="flex gap-1 text-xs items-center text-gray-400">
          <IconMapPin className="h-4 w-4" stroke={1.5} />
          {props.location}
        </div>
      </div>

      <Divider mx="xs" size="xs" my="xl" />

      {/* About */}
      <div className="px-3">
        <div className="text-2xl font-semibold">About</div>
        <div className="text-sm text-gray-300 text-justify">
          {props.about}
        </div>
      </div>

      <Divider mx="xs" my="xl" />

      {/* Skills */}
      <div className="px-3">
        <div className="text-2xl font-semibold">Skills</div>
        <div className="flex py-2 flex-wrap gap-2">
          {props.skills?.map((skill: string, index: number) => (
            <div
              key={index}
              className="bg-yellow-300 text-sm font-medium bg-opacity-15 rounded-3xl text-gray-600 px-3 py-1"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      <Divider mx="xs" my="xl" />

      {/* Experience */}
      <div className="px-3">
        <div className="text-2xl font-semibold mb-5">Experience</div>
        <div className="flex flex-col gap-8">
          {props.experience?.map((exp: any, index: number) => (
            <ExpCard key={index} {...exp} />
          ))}
        </div>
      </div>

      <Divider mx="xs" my="xl" />

      {/* Certifications */}
      <div className="px-3">
        <div className="text-2xl font-semibold mb-5">Certification</div>
        <div className="flex flex-col gap-8">
          {props.certifications?.map((cer: any, index: number) => (
            <Cartification key={index} {...cer} />
          ))}
        </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
};

export default Profile;
