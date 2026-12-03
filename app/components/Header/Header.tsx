"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { IoClose, IoMenu, IoArrowForwardOutline } from "react-icons/io5";

import logo from "@/app/favicon.ico";
import { navItems } from "@/app/constants/menuLinks";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full bg-[#081807] shadow-lg shadow-black/10">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
          <Link href="#home" onClick={closeMenu}>
            <Image
              src={logo}
              alt="ESTIA Aesthetic Centre"
              width={100}
              height={100}
              priority
              className="h-[68px] w-[68px] object-contain"
            />
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            className="group flex h-11 w-11 items-center justify-center text-[#EFC259] transition-colors duration-300 hover:text-[#F7F3E9] md:hidden"
          >
            <IoMenu className="text-3xl transition-transform duration-300 group-hover:scale-110" />
          </button>
          <div className="hidden md:flex flex-row items-center gap-4">
            {navItems.map((item) => (
              <a
                className="text-white hover:text-[#EFC259] transition-all"
                key={item.id}
                href={item.href}
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-900 flex h-screen flex-col bg-[#F7F3E9]"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#E8DDC8] px-6 md:px-12">
              <div className="flex items-center gap-3">
                <Image
                  src={logo}
                  alt="ESTIA"
                  width={65}
                  height={65}
                  className="h-14 w-14 object-contain"
                />

                <div className="flex flex-col">
                  <span className="text-lg font-semibold tracking-[0.15em] text-[#081807]">
                    ESTIA
                  </span>
                  <span className="text-[9px] tracking-[0.2em] text-[#8F8068]">
                    AESTHETIC CENTRE
                  </span>
                </div>
              </div>

              <button
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8DDC8] text-[#081807] transition-all duration-300 hover:bg-[#081807] hover:text-[#EFC259]"
              >
                <IoClose className="text-2xl" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center px-8 md:px-20">
              <div className="mb-8">
                <span className="text-xs font-medium tracking-[0.3em] text-[#A58A51]">
                  DISCOVER ESTIA
                </span>
              </div>

              <nav className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + index * 0.09,
                      duration: 0.4,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-center justify-between border-b border-[#E8DDC8] py-4 text-4xl font-light tracking-tight text-[#081807] transition-colors duration-300 hover:text-[#B58A2F] md:py-5 md:text-6xl"
                    >
                      <span>{item.name}</span>

                      <IoArrowForwardOutline className="text-2xl opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100 md:text-3xl" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="mt-10"
              >
                <Link
                  href="https://www.facebook.com/AestheticCentreEstia/?rdid=7KgAkvBbhtECD3a0"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-4 bg-[#081807] px-7 py-4 text-sm tracking-wider text-[#EFC259] transition-all duration-300 hover:bg-[#19331A]"
                >
                  შეხვედრის დაჯავშნა
                  <IoArrowForwardOutline className="text-lg" />
                </Link>
              </motion.div>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-[#E8DDC8] px-8 py-6 md:flex-row md:px-20">
              <span className="text-xs tracking-wider text-[#8F8068]">
                ESTIA ესთეტიკური ცენტრი
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
