import React, { useRef, useState } from "react";
import { Avatar, Button, Divider, Modal } from "@mantine/core";
import { IconCalendarMonth, IconHeart, IconMapPin } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { useDisclosure } from "@mantine/hooks";
import { DatePickerInput, TimeInput } from "@mantine/dates";

interface TalentProps {
  name: string;
  role: string;
  company: string;
  topSkills: string[];
  about: string;
  expectedCtc: string;
  location: string;
  image: string;
  posted?: boolean;
}

const TalentCard = (props: TalentProps) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [value, setValue] = useState<Date | null>(null);
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div className="bg-gray-700 px-3 py-3 w-96 flex flex-col gap-3 rounded-xl hover:shadow-[0_0_5px_1px_yellow] !shadow-yellow-500 transition duration-300 ease-in-out">

      {/* Top */}
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <Avatar
            size="lg"
            radius="xl"
            src={`${props.image}.png`}
            alt="avatar"
            className="bg-yellow-400 rounded-full"
          />

          <div>
            <div className="font-semibold">{props.name}</div>
            <div className="text-xs text-gray-300">
              {props.role} • {props.company}
            </div>
          </div>
        </div>

        <IconHeart className="cursor-pointer text-gray-300" />
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {props.topSkills.map((skill, i) => (
          <div
            key={i}
            className="py-1 px-2 bg-gray-800 text-yellow-500 rounded text-xs"
          >
            {skill}
          </div>
        ))}
      </div>

      {/* About */}
      <p className="line-clamp-3 text-xs text-justify text-gray-400">
        {props.about}
      </p>

      <Divider size="xs" />
      {
        props.invited?<div className="flex gap-1 rext-gray-200 text-sm items-center">
         <IconCalendarMonth stroke={1.5}/> Interview : Augest 27, 2026 10:00 AM
        </div>:<div className="flex justify-between">{/* Bottom */}
        <div className="font-semibold text-gray-300">
          {props.expectedCtc}
        </div>

        <div className="flex gap-1 text-xs items-center text-gray-400">
          <IconMapPin className="h-4 w-4" stroke={1.5} />
          {props.location}
        </div>
      </div>
      }

      
      

      <Divider size="xs" />

      {/* Buttons */}
      <div className="flex [&>*]:p-1  [&>*]:w-1/2">
      {
        !props.invited  && <>
         <Link to="/talent-profile" className="w-1/2">
          <Button color="yellow" variant="outline" fullWidth>
            Profile
          </Button>
        </Link>

        <div className="w-1/2">
          {props.posted ? (
            <Button
              variant="light"
              fullWidth
              rightSection={<IconCalendarMonth className="w-5 h-5" />}
              onClick={open}
            >
              Schedule
            </Button>
          ) : (
            <Button variant="light" fullWidth>
              Message
            </Button>
          )}
        </div>
        </>
      }
       {
        props.invited && <>
        <div> <Button   variant="light" fullWidth>
              Accept
            </Button></div>
        <div> <Button color="yellow" variant="light" fullWidth>
              Reject
            </Button></div>
        </>
       }
      </div>

      {/* Modal */}
      <Modal opened={opened} onClose={close} title="Schedule Interview" centered>
        <div className="flex flex-col gap-4">
          <DatePickerInput
            value={value}
            minDate={new Date()}
            onChange={setValue}
            label="Date"
            placeholder="Enter date"
          />

          <TimeInput
            label="Time"
            ref={ref}
            onClick={() => ref.current?.showPicker()}
          />

          <Button variant="light" fullWidth>
            Schedule
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default TalentCard;
