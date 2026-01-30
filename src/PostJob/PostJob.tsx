import React, { useState } from 'react';
import SelectInput from './Selectinput';
import jobSearchFields from '../data/JobserchfiledData';
import { Button, TagsInput, TextInput } from '@mantine/core';
import TextEditor from './TextEditor';


const PostJob = () => {
  const [form, setForm] = useState<{ [key: string]: string }>({});

  return (
    <div className="w-4/5 mx-auto">
      <div className="text-2xl font-semibold mb-5">Post a Job</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 [&>*]:w-6/7">
        {jobSearchFields.map((field) => (
          <SelectInput
            key={field.label}
            label={field.label}
            placeholder={field.placeholder}
            options={field.options}
            value={form[field.label] || ''}
            onChange={(value) =>
              setForm({ ...form, [field.label]: value })
            }
          />
        ))}
      </div>

<TagsInput
  label="Skills"
  placeholder="Enter skills"
  splitChars={[',']}
  clearable
  withAsterisk
  acceptValueOnBlur
/>
<div>
  <div className='text-sm font-medium'>Job description</div>
  <TextEditor/>
</div>
<div className='flex gap-4 py-5'>
  <Button  color="yellow" variant="light">Publish Job</Button>
  <Button  color="yellow" variant="outline">Save as Draft</Button>
</div>
    </div>
  );
};

export default PostJob;
