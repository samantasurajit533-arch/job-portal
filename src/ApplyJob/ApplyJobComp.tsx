import {
  Button,
  Divider,
  FileInput,
  LoadingOverlay,
  Notification,
  NumberInput,
  Textarea,
  TextInput,
} from "@mantine/core";
import { IconCheck, IconPaperclip } from "@tabler/icons-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ApplyJobComp = () => {
  const [Preview, setPreview] = useState(false);
  const [Submit, setSubmit] = useState(false);
  const [sec, setSec] = useState(5);
  const navigate=useNavigate();

  const halndelpreviwe = () => {
    setPreview(!Preview);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handlesubmit = () => {
    setSubmit(true);
    let x=5;
    setInterval(()=>{
      x--;
      setSec(x); 
      if(x==0){
      navigate('/find-jobs')
      } 

    },1000)
  };
  return (
    <>
      <div className="w-2/3 mx-auto">
      <LoadingOverlay className=""
          visible={Submit}
          zIndex={1000}
          overlayProps={{ radius: 'sm', blur: 2 }}
          loaderProps={{ color: 'red', type: 'bars' }}
        />
        {/* Job Header */}
        <div className="flex justify-center">
          <div className="flex gap-2 items-center">
            <div className="p-3 bg-gray-800 rounded-xl">
              <img className="h-14" src="Google2.png" alt="logo" />
            </div>

            <div>
              <div className="font-semibold text-2xl">Frontend Developer</div>
              <div className="text-lg text-gray-300">
                Google • 12 days ago • 25 Applications
              </div>
            </div>
          </div>
        </div>

        <Divider my="xl" />

        {/* Form Title */}
        <div className="text-xl font-semibold ml-2 mb-5">
          Submit Your Application
        </div>

        {/* Form */}
        <div className="flex gap-5 flex-col">
          <div className="flex gap-10 [&>*]:w-1/2">
            <TextInput
              readOnly={Preview}
              variant={Preview ? "unstyled" : "default"}
              className={`${Preview ? "text-gray-200 font-semibold" : ""}`}
              label="Full Name"
              withAsterisk
              placeholder="Enter name"
            />
            <TextInput
              readOnly={Preview}
              variant={Preview ? "unstyled" : "default"}
              className={`${Preview ? "text-gray-200 font-semibold" : ""}`}
              label="Email"
              withAsterisk
              placeholder="Enter Email"
            />
          </div>

          <div className="flex gap-10 [&>*]:w-1/2">
            <NumberInput
              readOnly={Preview}
              variant={Preview ? "unstyled" : "default"}
              className={`${Preview ? "text-gray-200 font-semibold" : ""}`}
              label="Phone Number"
              hideControls
              min={0}
              max={999999999999}
              clampBehavior="strict"
              withAsterisk
              placeholder="Enter Ph.no"
            />
            <TextInput
              readOnly={Preview}
              variant={Preview ? "unstyled" : "default"}
              className={`${Preview ? "text-gray-200 font-semibold" : ""}`}
              label="Personal Website"
              placeholder="Enter URL"
            />
          </div>

          <FileInput
            readOnly={Preview}
            variant={Preview ? "unstyled" : "default"}
            className={`${Preview ? "text-gray-200 font-semibold" : ""}`}
            leftSection={<IconPaperclip stroke={1.5} />}
            label="Attach your CV"
            placeholder="Your CV"
            leftSectionPointerEvents="none"
          />

          <Textarea
            readOnly={Preview}
            variant={Preview ? "unstyled" : "default"}
            className={`${Preview ? "text-gray-200 font-semibold" : ""}`}
            withAsterisk
            placeholder="Type something about yourself..."
            label="Cover Letter"
            autosize
            minRows={4}
          />

          {!Preview && (
            <Button onClick={halndelpreviwe} color="yellow" variant="light">
              Preview
            </Button>
          )}
          {Preview && (
            <div className="flex gap-10 [&>*]:w-1/2">
              <Button
                fullWidth
                onClick={halndelpreviwe}
                color="yellow"
                variant="light"
              >
                Edit
              </Button>
              <Button
                fullWidth
                onClick={handlesubmit}
                color="yellow"
                variant="light"
              >
                Submit
              </Button>
            </div>
          )}
        </div>
      </div>
    
        <Notification className={`!border-y-amber-300 -translate-y-20   z-[1001] !fixed top-0 left-[35%] trasition duration-300 ease-in-out ${Submit?"translate-y-20":"-translate-y-20"}`}
          icon={<IconCheck />}
          color="teal"
          withBorder
          title="Application submitted!"
          mt="md" withCloseButton={false}
        >
        Redirecting to Find jobs in {sec} seconds........
        </Notification>
     
    </>
  );
};

export default ApplyJobComp;
