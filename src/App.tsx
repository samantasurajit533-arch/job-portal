// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import '@mantine/carousel/styles.css';
import "@mantine/core/styles.css";
import '@mantine/tiptap/styles.css';
import '@mantine/dates/styles.css';
import Homepage from "./Pages/Homepage";
import Findjobs from "./Pages/Findjobs";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import FindTalentPage from "./Pages/FindTalentPage";
import TalentProfilePage from "./Pages/TalentProfilePage";
import PostJobPage from "./Pages/PostJobPage";
import JobDescriptionPage from "./Pages/JobDescriptionPage";
import ApplyJobPage from "./Pages/ApplyJobPage";
import CompanyPage from "./Pages/CompanyPage";
import PostedJob from "./Pages/PostedJob";
import JobHistoryPage from "./Pages/JobHistoryPage";
import SignupPage from "./Pages/SignupPage";

function App() {
  return (
    <MantineProvider defaultColorScheme="dark">

      <BrowserRouter>
      <div>
      <Header />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/find-jobs" element={<Findjobs />} />
          <Route path="/jobs" element={<JobDescriptionPage />} />
          <Route path="/apply-job" element={<ApplyJobPage />} />
          <Route path="/find-talent" element={<FindTalentPage />} />
          <Route path="/post-job" element={<PostJobPage/>} />
          <Route path="/posted-job" element={<PostedJob/>} />
          <Route path="/job-history" element={<JobHistoryPage/>} />
          <Route path="/sign-up" element={<SignupPage/>} />
          <Route path="/Company" element={<CompanyPage/>} />
          
          <Route path="/talent-profile" element={<TalentProfilePage />} />
          <Route path="*" element={<Homepage />} />
        </Routes>
        <Footer/>
        </div>
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
