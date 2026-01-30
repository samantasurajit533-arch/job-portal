// src/Header/Header.tsx
import React, { useState } from "react";
import { Avatar, Indicator } from "@mantine/core";
import {
  IconBell,
  IconSettings,
  IconStackFilled,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import Navelinks from "./Navelinks";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (location.pathname === "/sign-up") return null;

  return (
    <>
      {/* Header */}
      <div className="w-full bg-gray-900 h-20 text-amber-50 flex items-center justify-between px-8 shadow-md relative">
        {/* Logo */}
        <div className="flex items-center gap-3 text-2xl font-bold">
          <IconStackFilled className="h-10 w-10 text-yellow-400" />
          <span className="text-yellow-400">JobStack</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <Navelinks />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          {/* Profile */}
          <div className="hidden md:flex items-center gap-2">
            <Avatar src="avatar.png" radius="xl" size="sm" />
            <span className="text-blue-500">Surajit</span>
          </div>

          {/* Settings */}
          <div className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 cursor-pointer">
            <IconSettings size={20} />
          </div>

          {/* Notifications */}
          <div className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 cursor-pointer">
            <Indicator color="pink" size={10} offset={6} processing>
              <IconBell size={20} />
            </Indicator>
          </div>

          {/* Mobile Menu Button */}
          <div
            className="md:hidden bg-gray-800 p-2 rounded-full hover:bg-gray-700 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden fixed top-20 right-0 w-full bg-gray-900
        transform transition-transform duration-300 ease-in-out
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col gap-6 p-6">
          <Navelinks mobile />
        </div>
      </div>
    </>
  );
};

export default Header;
