import Image from "next/image";
import Link from "next/link";
import { IoArrowForwardOutline } from "react-icons/io5";
import natia from "@/public/Gemini_Generated_Image_q42y86q42y86q42y.jpeg";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7F3E9] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* IMAGE */}
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[48%] border border-[#EFC259]/50 p-3">
            <div className="relative h-full w-full overflow-hidden rounded-t-[48%] rounded-b-[48%] bg-[#E8DDC8]">
              <Image
                src={natia}
                alt="ESTIA-ს სპეციალისტი"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-8 -right-4 -z-0 h-36 w-36 rounded-full border border-[#EFC259]/50 md:-right-10" />
        </div>

        <div className="relative z-10 flex flex-col items-start pt-8 lg:pt-0">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#B58A2F]" />
            <span className="text-xs font-medium tracking-[0.15em] text-[#9A7838]">
              გაიცანით ნათია
            </span>
          </div>

          <h2 className="max-w-xl text-4xl font-light leading-[1.2] tracking-tight text-[#081807] sm:text-5xl lg:text-6xl">
            სილამაზე იწყება
            <span className="block text-[#B58A2F]">პროფესიონალიზმით</span>
          </h2>

          <div className="mt-8 h-px w-16 bg-[#EFC259]" />

          <h3 className="mt-8 text-2xl font-medium text-[#081807]">
            ნათია ბერიძე
          </h3>

          <p className="mt-2 text-sm tracking-wide text-[#A58A51]">
            სპეციალისტის პოზიცია
          </p>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#252B23]/70">
            გაიცანით ადამიანი, რომელიც ESTIA-ს საქმიანობის ნაწილია. გაეცანით მის
            პროფესიულ გზას, სპეციალიზაციასა და იმ მიდგომას, რომლითაც თითოეულ
            სტუმარს ემსახურება.
          </p>

          <div className="mt-9 flex flex-col gap-4 border-l border-[#EFC259] pl-5">
            <p className="text-sm leading-7 text-[#252B23]/70">
              „სილამაზე ინდივიდუალურია და თითოეულ ადამიანს საკუთარი ისტორია
              აქვს.“
            </p>
          </div>

          <Link
            href="https://www.facebook.com/AestheticCentreEstia/?rdid=7KgAkvBbhtECD3a0"
            className="group mt-10 inline-flex items-center gap-4 bg-[#081807] px-7 py-4 text-sm font-medium text-[#F7F3E9] transition-all duration-300 hover:bg-[#19331A]"
          >
            დაგვიკავშირდით
            <IoArrowForwardOutline className="text-[#EFC259] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
