import React from "react";
import { Divider } from "@mantine/core";

import SearchBar1 from "../Findjobs/SearchBar1";
import Jobs from "../Findjobs/Jobs";

const Findjobs = () => {
  return (
    <div className="min-h-screen bg-gray-800 font-['Poppins'] p-1">
      <Divider size="xs" mx="md" />
      <SearchBar1 />
      <Divider size="xs" mx="md" />
       <Jobs />
    </div>
  );
};

export default Findjobs;
