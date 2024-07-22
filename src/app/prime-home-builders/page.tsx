"use client";
import {
  Button,
  Cards,
  FeaturedPropertiesHeading,
  NavbarComp,
} from "@/components";
import Image from "next/image";
import { useState } from "react";

// export const metadata: Metadata = {
//   title: "Properties - Prime Homes",
//   description:
//     "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards.We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
// };

const listItems = [
  {
    id: 1,
    title: "200+",
    description: "Happy Customers",
  },
  {
    id: 1,
    title: "10+",
    description: "Properties For Clients",
  },
  {
    id: 1,
    title: "16+",
    description: "Years of Experience",
  },
];

const data = [
  {
    id: 1,
    title: "Under construction at Old Yundum",
    description: "...",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c1.jpg",
    price: "...",
  },
  {
    id: 2,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c2.jpg",
    price: "...",
  },
  {
    id: 3,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c3.jpg",
    price: "...",
  },
  {
    id: 4,
    title: "Dalaba Estate",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/r3.jpeg",
    price: "...",
  },
  {
    id: 5,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c5.jpg",
    price: "...",
  },
  {
    id: 6,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/land.jpeg",
    price: "...",
  },
  {
    id: 7,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c6.jpg",
    price: "...",
  },
  {
    id: 8,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c7.jpg",
    price: "...",
  },
  {
    id: 9,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c8.jpg",
    price: "...",
  },
  {
    id: 10,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c9.jpg",
    price: "...",
  },
  {
    id: 11,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c10.jpg",
    price: "...",
  },
  {
    id: 12,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c11.jpg",
    price: "...",
  },
  {
    id: 13,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c12.jpg",
    price: "...",
  },
  {
    id: 14,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c13.jpg",
    price: "...",
  },
  {
    id: 15,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c14.jpg",
    price: "...",
  },
  {
    id: 16,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c15.jpg",
    price: "...",
  },
  {
    id: 17,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c16.jpg",
    price: "...",
  },
  {
    id: 18,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c17.jpg",
    price: "...",
  },
  {
    id: 19,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c18.jpg",
    price: "...",
  },
  {
    id: 20,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c19.jpg",
    price: "...",
  },
  {
    id: 21,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c20.jpg",
    price: "...",
  },
  {
    id: 22,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c21.jpg",
    price: "...",
  },
  {
    id: 23,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c22.jpg",
    price: "...",
  },
  {
    id: 24,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c23.jpg",
    price: "...",
  },
];

const sale = [
  {
    id: 1,
    title: "Rustic Retreat Cottage",
    description:
      "The Prime Residence Apartment at the Airport Residence is proposed to be sold for $64,999. Spacious luxurious Unfurnished 2 bedroom apartment,, 2 bathrooms, kitchen, dining and living room. Units are surrounded will balconies. ",
    option1: "2-Bedroom",
    option2: "2 bathrooms",
    option3: "open kitchen...",
    image: "/assets/images/h3.png",
    price: "$64,999",
  },
];

const Properties = () => {
  const [option, setOption] = useState("rentals");
  const [active, setActive] = useState<string>("construction");
  const [text, setText] = useState("rentals");

  return (
    <>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <div className="relative">
        <div className="relative h-[120.5vh] sm:h-[120vh] md:h-[60vh] mb-[6.5rem] md:mb-0 xl:h-[80vh] w-full">
          <Image
            fill
            alt={"close"}
            objectFit="cover"
            className="absolute"
            src="/assets/images/prime.webp"
          />
          <div className="w-full h-full bg-black/50 absolute" />
        </div>
        <div className="absolute top-44 xl:top-44 sm:top-10 md:top-40 xl:left-20 px-4 md:0 lg:right-60 xl:w-1/2">
          <h1 className="text-white font-bold text-xl sm:text-3xl md:text-4xl md:leading-[52px] font-sans">
            All About Us Building your next dream home.
          </h1>
          <p className="text-white py-4 font-medium text-xs sm:text-sm md:text-base">
            Prime Home Builders is a Gambian-based construction company
            specializing in houses, apartments, and duplexs. With over 5 years
            of experience, we have a proven track record of delivering
            high-quality construction projects on time and within budget.
          </p>
        </div>
      </div>
      <div className="grid  grid-cols-2 gap-2 md:gap-5 md:mt-4 mb-20 md:mb-0 -mt-8 md:-mt-0 lg:mt-8 mx-4 xl:mx-20 xl:w-1/2">
        <Button
          onClick={() => setActive("construction")}
          title={"Construction"}
          className={
            active === "construction"
              ? "bg-black"
              : "bg-white border !text-black"
          }
        />
        <Button
          className={
            active === "construction-management"
              ? "bg-black"
              : "bg-white border !text-black"
          }
          onClick={() => setActive("construction-management")}
          title={"Construction Management"}
        />
      </div>
      <div className="-mt-24 md:-mt-0">
        <FeaturedPropertiesHeading
          title={
            active === "construction"
              ? "Construction"
              : "Construction Management"
          }
          description="Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the perfect property that resonates with your vision of home"
          showBtn={false}
        />
      </div>
      <Cards data={data} />
    </>
  );
};

export default Properties;
