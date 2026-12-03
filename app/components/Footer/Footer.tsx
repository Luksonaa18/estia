
import Image from "next/image";
import Link from "next/link";
import logo from "@/app/favicon.ico";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { IoArrowUpOutline, IoArrowForwardOutline } from "react-icons/io5";
import { navItems } from "@/app/constants/menuLinks";

const Footer = () => {
  const services = [
    { name: "ჩვენი სერვისები", href: "#services" },
    { name: "ESTIA-ს შესახებ", href: "#about" },
    { name: "შეხვედრის დაჯავშნა", href: "#contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#081807] text-[#F7F3E9]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#EFC259]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 md:px-12 md:pt-24">
        <div className="grid grid-cols-1 gap-12 border-b border-[#EFC259]/20 pb-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link href="#home" className="inline-flex items-center gap-4">
              <Image
                src={logo}
                alt="ESTIA ესთეტიკის ცენტრი"
                width={90}
                height={90}
                className="h-20 w-20 object-contain"
              />

              <div className="flex flex-col">
                <span className="text-3xl font-semibold tracking-[0.12em] text-[#EFC259]">
                  ESTIA
                </span>
                <span className="text-xs text-[#F7F3E9]/70">
                  ესთეტიკის ცენტრი
                </span>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-7 text-[#F7F3E9]/60">
              აღმოაჩინეთ ადგილი, სადაც სილამაზე, ზრუნვა და თავდაჯერებულობა
              ერთიანდება. იზრუნეთ საკუთარ სილამაზესა და კეთილდღეობაზე ESTIA-სთან
              ერთად.
            </p>
            <div className="mt-7 flex items-center gap-3">
 

              <a
                href="https://www.facebook.com/AestheticCentreEstia/?rdid=7KgAkvBbhtECD3a0"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EFC259]/30 text-[#EFC259] transition-all duration-300 hover:border-[#EFC259] hover:bg-[#EFC259] hover:text-[#081807]"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-7 text-sm font-semibold text-[#EFC259]">
              ნავიგაცია
            </h3>

            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#F7F3E9]/65 transition-all duration-300 hover:translate-x-1 hover:text-[#EFC259]"
                  >
                    <span>{item.name}</span>
                    <IoArrowForwardOutline className="opacity-0 transition-all duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 text-sm font-semibold text-[#EFC259]">
              გაიცანით ESTIA
            </h3>

            <ul className="flex flex-col gap-4">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#F7F3E9]/65 transition-all duration-300 hover:translate-x-1 hover:text-[#EFC259]"
                  >
                    <span>{item.name}</span>
                    <IoArrowForwardOutline className="opacity-0 transition-all duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#EFC259]/60 pb-2 text-sm font-medium text-[#EFC259] transition-colors duration-300 hover:border-[#F7F3E9] hover:text-[#F7F3E9]"
            >
              დაგვიკავშირდით
              <IoArrowForwardOutline className="text-base" />
            </Link>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-[#F7F3E9]/40">
            © ESTIA ესთეტიკის ცენტრი. ყველა უფლება
            დაცულია.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-xs text-[#EFC259]/70">
              სილამაზე · ზრუნვა · თავდაჯერებულობა
            </span>

            <Link
              href="#home"
              aria-label="გვერდის დასაწყისში დაბრუნება"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EFC259]/30 text-[#EFC259] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EFC259] hover:text-[#081807]"
            >
              <IoArrowUpOutline className="text-xl" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
