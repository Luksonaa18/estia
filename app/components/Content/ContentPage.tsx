import Image from "next/image";
import Link from "next/link";
import AboutSection from "../about/page";

const ContentPage = () => {
  return (
    <main className="w-full bg-[#F7F3E9]">
      <section
        id="home"
        className="relative flex min-h-[calc(100svh-5rem)] w-full items-center overflow-hidden px-6 py-16 pt-28 md:px-12 lg:px-20"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-[#EFC259]/20" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#EFC259]/20" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative z-10 flex flex-col items-start">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#B58A2F]" />
              <span className="text-xs font-medium tracking-[0.2em] text-[#9A7838]">
                ESTIA AESTHETIC CENTRE
              </span>
            </div>

            <h1 className="max-w-xl text-5xl font-light leading-[1.15] tracking-tight text-[#081807] sm:text-6xl lg:text-7xl">
              აღმოაჩინე
              <span className="block font-normal text-[#B58A2F]">
                შენი სილამაზე
              </span>
              ჩვენთან ერთად
            </h1>

            <p className="mt-7 max-w-md text-base leading-8 text-[#252B23]/70 md:text-lg">
              შენი სილამაზე ჩვენი შთაგონებაა. აღმოაჩინე ესთეტიკური ზრუნვის ახალი
              გამოცდილება ESTIA-სთან ერთად.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#services"
                className="group flex items-center gap-4 bg-[#081807] px-7 py-4 text-sm font-medium text-[#F7F3E9] transition-all duration-300 hover:bg-[#19331A]"
              >
                ჩვენი სერვისები
                <span className="text-[#EFC259] transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="#contact"
                className="border-b border-[#B58A2F]/60 pb-2 text-sm font-medium text-[#081807] transition-colors duration-300 hover:border-[#081807]"
              >
                დაჯავშნე ვიზიტი
              </Link>
            </div>
            <div className="mt-16 flex items-center gap-5 border-t border-[#E8DDC8] pt-7">
              <span className="text-3xl font-light text-[#B58A2F]">ESTIA</span>
              <div className="h-9 w-px bg-[#E8DDC8]" />
              <p className="max-w-[180px] text-xs leading-6 text-[#252B23]/60">
                სილამაზე · ზრუნვა · თავდაჯერებულობა
              </p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[48%] border border-[#EFC259]/50 p-3">
              <div className="relative h-full w-full overflow-hidden rounded-t-[48%] rounded-b-[48%] bg-[#E8DDC8]">
                <Image
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=85&w=1200&auto=format&fit=crop"
                  alt="ესთეტიკური მოვლის პროცედურა"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#081807]/5" />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 flex items-center gap-3 border border-[#E8DDC8] bg-[#F7F3E9] p-4 shadow-xl shadow-[#081807]/5 sm:-left-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#081807] text-[#EFC259]">
                ✦
              </div>
              <div>
                <p className="text-sm font-medium text-[#081807]">ESTIA</p>
                <p className="text-xs text-[#8F8068]">ზრუნვა შენს სილამაზეზე</p>
              </div>
            </div>
            <div className="absolute -right-5 top-10 h-16 w-16 rounded-full border border-[#EFC259]/60 sm:-right-8" />
          </div>
        </div>
      </section>
      <AboutSection/>
    </main>
  );
};

export default ContentPage;
