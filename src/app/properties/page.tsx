"use client";
import {
  Button,
  Cards,
  EstateJourney,
  FeaturedPropertiesHeading,
  NavbarComp,
} from "@/components";
import { Metadata } from "next";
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
    title: "Tanji at the Taf Estate",
    description:
      "Fully furnished 2-bed home at Tanji,  2 bathroom All rooms Air-conditioned Kitchen Back yard for family functions or grills",
    option1: "2 bathroom",
    option2: "Air-conditioned",
    option3: "Kitchen",
    image: "/assets/images/r1.jpeg",
    price: "£32 per night",
  },
  {
    id: 2,
    title: "Bijilo WaterFront Apartments 💧",
    description:
      "3 Bedroom Beach Side Apartment for Rent Fully furnished  Free wifi Fully AC Beach Side Laundry Machine available  Free Cleaning service  Large Balcony  Free swimming 🏊‍♂️ pool accessElectricity supply 24hrs. Come and enjoy your holiday with us where the ocean meets the sky ✨️  ",
    option1: "Free wifi",
    option2: "Free Cleaning service ",
    option3: "Large Balcony",
    image: "/assets/images/r2.jpeg",
    price: " $100 per night",
  },
  {
    id: 3,
    title: "Dalaba",
    description:
      "Prime Residence Apartment,Dalaba  Luxury Apartments 3 bedrooms3 bathrooms Fully furnished Free wifi All rooms Air-conditioned 24-hour man security with cctv surveillance 24-hour water and electricity backup",
    option1: "3-Bedrooms",
    option2: "3-Bathrooms",
    option3: "Free wifi",
    image: "/assets/images/r3.jpeg",
    price: "$49.99 per night",
  },
  {
    id: 4,
    title: "Kololi sands ",
    description:
      "Luxury and modern apartment, one bedroom with large terrace or balcony. With unparalleled views and garden access. Modern-day bathroom and a high-end kitchen, Wi-Fi smart TV and room is fully air conditioning",
    option1: "1-Bedroom",
    option2: "garden access",
    option3: "High-end kitchen",
    image: "/assets/images/r4.jpeg",
    price: " £120 per night",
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

const land = [
  {
    id: 1,
    title: "Location- Dalaba",
    description:
      "Sanyang Sanchaba Estate is located within a developing community in the Sanyang District. Its approximately 500 meters from the highway. Its consist of 14 plots. 4 of which are already sold. The plots sizes are irregular. The largest size is around 442sqm at a price of D981,682 and the smallest plot is around 267sqm at a price of D570,797. ",
    option1: "Electricity",
    option2: "Water",
    option3: "Street Light",
    image: "/assets/images/land.jpeg",
    price: "Largest - D981,682, Smallest - D570,797",
  },
];

const listOfProperties = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h4.png",
  },
  {
    id: 2,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h5.png",
  },
  {
    id: 3,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h6.png",
  },
  {
    id: 4,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h7.png",
  },
  {
    id: 5,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h8.png",
  },
  {
    id: 6,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h9.png",
  },
  {
    id: 7,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h10.png",
  },
  {
    id: 8,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h11.png",
  },
  {
    id: 9,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h12.png",
  },
];

const Properties = () => {
  const [option, setOption] = useState("rentals");
  const [text, setText] = useState("rentals");

  console.log(option);
  return (
    <>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <div className="relative">
        <div className="relative h-[80.5vh] sm:h-[80vh] md:h-[60vh] mb-[6.5rem] md:mb-0 xl:h-[110vh] w-full">
          <Image
            fill
            alt={"close"}
            objectFit="cover"
            className="absolute"
            src="/assets/images/properties-banner.png"
          />
          <div className="w-full h-full bg-black/50 absolute" />
        </div>
        <div className="absolute top-44 xl:top-40 sm:top-10 md:top-40 xl:left-20 px-4 md:0 lg:right-60 xl:w-1/2">
          <h1 className="text-white font-bold text-xl sm:text-3xl md:text-4xl md:leading-[52px] font-sans">
            Find Your Dream Property
          </h1>
          <p className="text-white py-4 font-medium text-xs sm:text-sm md:text-base">
            Welcome to Prime Homes, where your dream property awaits in every
            corner of our beautiful world. Explore our curated selection of
            properties, each offering a unique story and a chance to redefine
            your life. With categories to suit every dreamer, your journey
          </p>
          <div className="md:flex justify-center flex-col items-center bg-white rounded-xl xl:w-[80vw]">
            <div className="sm:mt-14 min-w-[70vw] md:mt-8 grid-cols-2 grid sm:flex border-[10px] rounded-t-xl border-black items-center justify-center md:justify-between  gap-5">
              <div className="text-black md:shadow  flex-1 md:w-[45vw] xl:w-[55vw] md:flex-none  bg-white border h-2 md:h-[5.7rem] gap-100 flex  justify-between items-center md:border-black rounded-md pl-2 sm:pl-5 py-10">
                <input
                  type="text"
                  placeholder="Search For A Property"
                  onChange={(text: any) => {
                    setText(text.target.value);
                  }}
                  className="outline-none flex-1 text-black placeholder:text-black min-w-full md:min-w-full"
                ></input>
                <div className="px-4">
                  <Button
                    title="Find Property"
                    onClick={() => {
                      if (text.includes("land")) {
                        setOption("land");
                      }
                      if (text.includes("sale")) {
                        setOption("sale");
                      }
                    }}
                    className="md:h-[3.4rem] h-10 min-w-max md:max-w-full"
                  />
                </div>
              </div>
            </div>
            <div className="grid-cols-2 min-w-full  grid sm:flex items-center justify-center gap-5">
              <div className="text-black shadow flex-1  bg-white border h-[5.7rem]  flex  justify-between items-center md:border-black rounded-xl sm:rounded-none px-4 py-10">
                <div className="hidden md:flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-1.png"
                    />
                  </div>
                  <h6>&nbsp;Location</h6>
                </div>
                <div className="flex items-center min-w-max flex-1 sm:flex-none">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-2.png"
                    />
                  </div>
                  <h6>
                    &nbsp;Property Type{" "}
                    <select
                      name=""
                      id=""
                      onChange={(event) => setOption(event?.target.value)}
                      className="border border-black rounded"
                    >
                      <option value="rental">Rental</option>
                      <option value="sale">Sale</option>
                      <option value="land">Land</option>
                    </select>
                  </h6>
                </div>
                <div className="hidden md:flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-3.png"
                    />
                  </div>
                  <h6>&nbsp;Pricing Range</h6>
                </div>
                <div className="hidden md:flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-4.png"
                    />
                  </div>
                  <h6>&nbsp;Property Size</h6>
                </div>
                <div className="hidden md:flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-5.png"
                    />
                  </div>
                  <h6>&nbsp;Build Year</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-24 md:-mt-0">
        <FeaturedPropertiesHeading
          title="Discover a World of Possibilities"
          description="Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the perfect property that resonates with your vision of home"
          showBtn={false}
        />
      </div>
      <Cards
        data={option === "land" ? land : option === "sale" ? sale : data}
      />
      <Cards data={listOfProperties} />

      <EstateJourney />
    </>
  );
};

export default Properties;
