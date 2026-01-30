import React from 'react';

const Certification = (props:any) => {
  return (
    <div className="flex flex-col gap-2">

      {/* Top Section */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">

          <div className="p-2 bg-gray-900 rounded-md">
            <img
              className="h-7"
              src="Google2.png"
              alt="Google logo"
            />
          </div>

          <div className="flex flex-col">
            <div className="font-semibold">{props.name}</div>
            <div className='text-sm text-gray-300'>{props.issuer}</div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className='flex flex-col justify-between items-end' >
        <div className="text-sm text-gray-300">{props.issueDate}</div>
        <div className="text-sm text-gray-300">{props.certificationId}</div>
      </div>

    </div>
  );
};

export default Certification;
