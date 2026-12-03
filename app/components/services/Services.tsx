"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { IoArrowForwardOutline } from "react-icons/io5";
import { services } from "@/app/constants/procedures";

const Services = () => {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-[#F7F3E9] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full border border-[#EFC259]/20" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#B58A2F]" />
            <span className="text-xs font-medium tracking-[0.15em] text-[#9A7838]">
              ESTIA AESTHETIC CENTRE
            </span>
            <span className="h-px w-10 bg-[#B58A2F]" />
          </div>

          <h2 className="max-w-2xl text-4xl font-light leading-tight text-[#081807] sm:text-5xl lg:text-6xl">
            სერვისები, რომლებსაც
            <span className="block text-[#B58A2F]">გთავაზობთ</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#252B23]/65 md:text-base">
            გაეცანით ჩვენს მომსახურებას და აღმოაჩინეთ თქვენზე მორგებული
            ესთეტიკური ზრუნვის შესაძლებლობები.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="group relative isolate aspect-[4/5] overflow-hidden bg-[#081807]"
            >
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              ) : null}

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#081807] via-[#081807]/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

              {/* GOLD BORDER */}
              <div className="absolute inset-4 border border-[#EFC259]/0 transition-all duration-700 group-hover:border-[#EFC259]/50" />

              {/* TOP NUMBER */}
              <div className="absolute left-8 right-8 top-8 flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] text-[#EFC259]">
                  0{index + 1} / 07
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EFC259]/60 text-[#EFC259] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#EFC259] group-hover:text-[#081807]">
                  ✦
                </span>
              </div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="mb-4 h-px w-10 bg-[#EFC259] transition-all duration-500 group-hover:w-20" />

                <h3 className="text-2xl font-medium leading-snug text-[#F7F3E9] md:text-3xl">
                  {service.title}
                </h3>

                {service.description && (
                  <p className="mt-3 max-w-sm text-sm leading-6 text-[#F7F3E9]/70">
                    {service.description}
                  </p>
                )}

                <Link
                  href="https://www.facebook.com/AestheticCentreEstia/?rdid=7KgAkvBbhtECD3a0"
                  className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-[#EFC259] transition-all duration-300 group-hover:gap-5"
                >
                  კონსულტაციისთვის
                  <IoArrowForwardOutline className="text-lg" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-20 flex flex-col items-center border-t border-[#E8DDC8] pt-12 text-center">
          <p className="text-sm leading-7 text-[#252B23]/65">
            გაქვთ კითხვები ჩვენს მომსახურებასთან დაკავშირებით?
          </p>

          <Link
            href="https://www.facebook.com/AestheticCentreEstia/?rdid=7KgAkvBbhtECD3a0"
            className="group mt-6 inline-flex items-center gap-4 bg-[#081807] px-8 py-4 text-sm font-medium text-[#F7F3E9] transition-all duration-300 hover:bg-[#19331A]"
          >
            დაგვიკავშირდით
            <IoArrowForwardOutline className="text-[#EFC259] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
