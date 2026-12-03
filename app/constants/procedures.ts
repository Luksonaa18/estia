import { Service } from "../types/proceduresTypes";
import image1 from "@/public/promo2.jpg";
import image2 from "@/public/719a40ac-cf7a-41e4-8df1-880cb0839a53.webp";
import image3 from "@/public/images (1).jpeg";

export const services: Service[] = [
  {
    id: 1,
    title: "ბიორევიტალიზაცია",
    slug: "biorevitalization",
    description: "კანის მოვლისა და დატენიანების პროცედურა.",
    image: image1,
  },
  {
    id: 2,
    title: "ბოტულინოთერაპია",
    slug: "botulinotherapy",
    description: "ესთეტიკური პროცედურა სახის კანისთვის.",
    image: image2,
  },
  {
    id: 3,
    title: "თვალის ზონის მეზოთერაპია",
    slug: "eye-mesotherapy",
    description: "თვალის ირგვლივ კანის მოვლა.",
    image: image3,
  },
  {
    id: 4,
    title: "ბუსტერიზაცია",
    slug: "boosterization",
    description: "კანის ესთეტიკური მოვლა.",
    image: image2,
  },
  {
    id: 5,
    title: "მასაჟი",
    slug: "massage",
    description: "მოდუნება და სხეულზე ზრუნვა.",
    image: image3,
  },
  {
    id: 6,
    title: "კარბოქსითერაპია",
    slug: "carboxytherapy",
    description: "ესთეტიკური მოვლის პროცედურა.",
    image: image1,
  },
  {
    id: 7,
    title: "სკლეროთერაპია",
    slug: "sclerotherapy",
    description: "სისხლძარღვოვანი პრობლემების სამკურნალო პროცედურა.",
    image: image2,
  },
];
