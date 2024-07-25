import {
  Cards,
  Clients,
  EstateJourney,
  FeaturedPropertiesHeading,
  NavbarComp,
  OurAchievements,
  OurValues,
} from "@/components";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";

export const metadata: Metadata = {
  title: "About - Prime Homes",
  description:
    "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards.We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
};

const ourWork = [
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
    id: 22,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c21.jpg",
    price: "...",
  },
];

const data = [
  {
    id: 2,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c22.jpg",
    price: "...",
  },
  {
    id: 3,
    title: "Under construction at Old Yundum",
    description: "... ",
    option1: "Construction",
    option2: " By Prime Home Builders ",
    option3: "Villa",
    image: "/assets/images/c23.jpg",
    price: "...",
  },
];

const listItems = [
  {
    id: 1,
    title: "200+",
    description: "Happy Customers",
  },
  {
    id: 1,
    title: "10k+",
    description: "Properties For Clients",
  },
  {
    id: 1,
    title: "16+",
    description: "Years of Experience",
  },
];

const AboutUs = () => {
  return (
    <div>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <div className="flex flex-col-reverse md:mt-40 mt-20 lg:flex-row items-center">
        <div className="lg:w-1/2 -mt-20 md:-mt-0">
          <div className="">
            <FeaturedPropertiesHeading
              descriptionClassName="!text-gray-500 !text-[15px]"
              title="ABOUT US"
              description="Prime Homes is one of the leading Real Estate Developer in the Gambia. We specialize in developing the highest quality commercial, residential and mixed-use space. Our belief in making great architecture guides our practice and we are proud to have delivered exceptional projects and excellent returns. Explore the site and discover how we can work together to develop your space."
              showBtn={false}
            />
            <div className="grid grid-cols-2 md:flex items-center gap-2 mx-4 xl:mx-20">
              {listItems.map(({ id, title, description }) => (
                <div
                  key={id}
                  className="text-black last:col-span-3  shadow flex-1 bg-black border h-[5.7rem] gap-100 flex flex-col justify-center items-center md:items-start border-black rounded-md pl-3 py-10"
                >
                  <h1 className="text-2xl font-bold  text-white py-1">
                    {title}
                  </h1>
                  <p className="text-gray-500 text-[13px]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative  h-[32rem] w-full lg:w-[50%] xl:w-[45%] mr-4 xl:mr-20">
          <Image
            fill
            alt={"house"}
            objectFit="contain"
            className="absolute"
            src="/assets/images/holding-house.png"
          />
        </div>
      </div>
      <OurValues />
      <div className="w-[80%]">
        <FeaturedPropertiesHeading
          title="Our Achievements"
          description="Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary."
          showBtn={false}
        />
      </div>
      <OurAchievements />
      <div className="w-[80%]">
        <FeaturedPropertiesHeading
          title="OUR TEAM"
          description="."
          showBtn={false}
        />
      </div>
      <Cards data={data} />

      <div className="w-[80%]">
        <FeaturedPropertiesHeading
          title="OUR WORKS"
          description="."
          showBtn={false}
        />
      </div>
      <Cards data={ourWork} />

      <div className="w-[80%] pt-10">
        <FeaturedPropertiesHeading
          title="Navigating the Prime homes Experience"
          description="At Prime homes, we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works."
          showBtn={false}
        />
      </div>
      <div className="mx-4 xl:mx-20">
        <div className="relative h-[32rem] md:h-[26rem] xl:h-[40rem] 2xl:h-[50rem] w-full md:block hidden">
          <Image
            fill
            alt={"house"}
            objectFit="contain"
            className="absolute"
            src="/assets/images/navigating.png"
          />
        </div>
        <div className="relative h-[45rem] sm:h-[80rem] text-left w-full md:hidden">
          <Image
            fill
            alt={"house"}
            objectFit="contain"
            className="absolute"
            src="/assets/images/navigating-mobile.png"
          />
        </div>
      </div>
      <div className="w-[80vw]">
        <FeaturedPropertiesHeading
          title="Our Valued Clients"
          description="At Prime Homes, we have had the privilege of working with a diverse range of clients across various industries. Here are some of the clients we've had the pleasure of serving"
          showBtn={false}
        />
      </div>
      <Clients />
      <EstateJourney />
    </div>
  );
};

export default AboutUs;
