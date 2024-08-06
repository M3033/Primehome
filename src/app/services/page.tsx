"use client";
import {
  Cards,
  EstateJourney,
  ExploreComp,
  FeaturedPropertiesHeading,
  FrequentlyAskedQuestions,
  NavbarComp,
  PropertyValuesComp,
} from "@/components";
import { Metadata } from "next";
import Image from "next/image";
import { useState } from "react";

// export const metadata: Metadata = {
//   title: "Services - Prime Homes",
//   description:
//     "Prime Homes is known as a leading Real Estate Developer throughout Gambia. We specialize in developing the highest quality commercial, residential, and mixed-use space. Our belief in making great architecture guides our practice, and we are proud to have delivered exceptional projects and excellent returns since 2021. Explore the site and discover how we can work together to develop your space.",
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

// const data = [
//   {
//     id: 1,
//     title: "Seaside Serenity Villa",
//     description:
//       "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
//   },
//   {
//     id: 2,
//     title: "Seaside Serenity Villa",
//     description:
//       "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
//   },
//   {
//     id: 3,
//     title: "Seaside Serenity Villa",
//     description:
//       "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
//   },
// ];

const propertyValue = [
  {
    id: 1,
    title: "Valuation Mastery",
    description:
      "Discover the true worth of your property with our expert valuation services.",
    image: "/assets/images/unlock-1.png",
  },
  {
    id: 2,
    title: "Strategic Marketing",
    description:
      "Selling a property requires more than just a listing; it demands a strategic marketing approach.",
    image: "/assets/images/unlock-2.png",
  },
  {
    id: 3,
    title: "Negotiation Wizardry",
    description:
      "Negotiating the best deal is an art, and our negotiation experts are masters of it.",
    image: "/assets/images/unlock-3.png",
  },
  {
    id: 4,
    title: "Closing Success",
    description:
      "A successful sale is not complete until the closing. We guide you through the intricate closing process.",
    image: "/assets/images/unlock-4.png",
  },
];

const constructionManagement = [
  {
    id: 1,
    description:
      "Our Tenant Management services ensure that your tenants have a smooth and reducing vacancies.",
    image: "/assets/images/const-1.png",
  },
  {
    id: 2,
    description:
      "Say goodbye to property maintenance headaches. We handle all aspects of property upkeep.",
    image: "/assets/images/const-2.png",
  },
  {
    id: 3,
    description:
      "Managing property finances can be complex. Our financial experts take care of rent collection",
    image: "/assets/images/const-3.png",
  },
  {
    id: 4,
    description:
      "Stay compliant with property laws and regulations effortlessly.",
    image: "/assets/images/const-4.png",
  },
];

const investment = [
  {
    id: 1,
    title: "Market Insight",
    description:
      "Stay ahead of market trends with our expert Market Analysis. We provide in-depth insights into real estate market conditions",
    image: "/assets/images/i1.png",
  },
  {
    id: 2,
    title: "ROI Assessment",
    description:
      "Make investment decisions with confidence. Our ROI Assessment services evaluate the potential returns on your investments",
    image: "/assets/images/i2.png",
  },
  {
    id: 3,
    title: "Customized Strategies",
    description:
      "Every investor is unique, and so are their goals. We develop Customized Investment Strategies tailored to your specific needs",
    image: "/assets/images/i3.png",
  },

  {
    id: 4,
    title: "Diversification Mastery",
    description:
      "Diversify your real estate portfolio effectively. Our experts guide you in spreading your investments across various property types and locations",
    image: "/assets/images/i4.png",
  },
];

const smartInvestment = [
  {
    id: 1,
    title: "Unlock Your Investment Potential",
    description:
      "Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.",
  },
];

const content = [
  {
    id: 1,
    title: "Others Services",
    description:
      "Prime Homes: Your one-stop real estate solution for valuation, research, portfolio management, and more expert services.",
    image: "/assets/images/i1.png",
  },
  {
    id: 2,
    title: "Farming",
    description:
      "Maximize farming investments with data-driven decisions. Our ROI Assessment evaluates potential returns on farm, land and investments.",
    image: "/assets/images/i2.png",
  },
];

const contentManagement = [
  {
    id: 1,
    title: "Unlock Your Content management",
    description:
      "Explore our Content Management Service categories and let us handle the complexities while you enjoy the benefits of engaging content and streamlined operations.",
  },
];

const data = [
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
];

const dalaba = [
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
    title: "Location- Sanyang",
    description:
      "Sanyang Sanchaba Estate is located within a developing community in the Sanyang District. Its approximately 500 meters from the highway. Its consist of 14 plots. 4 of which are already sold. The plots sizes are irregular. The largest size is around 442sqm at a price of D981,682 and the smallest plot is around 267sqm at a price of D570,797. ",
    option1: "Electricity",
    option2: "Water",
    option3: "Street Light",
    image: "/assets/images/land.jpeg",
    price: "Largest - D981,682, Smallest - D570,797",
  },
];

const kololiSand = [
  {
    id: 1,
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

const waterFont = [
  {
    id: 1,
    title: "BIJILO RELAX WATER FRONT",
    description:
      "Luxury and modern apartment, one bedroom with large terrace or balcony. With unparalleled views and garden access. Modern-day bathroom and a high-end kitchen, Wi-Fi smart TV and room is fully air conditioning",
    option1: "1-Bedroom",
    option2: "garden access",
    option3: "High-end kitchen",
    image: "/assets/images/r4.jpeg",
    price: " £120 per night",
  },
];

const tanjiFont = [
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
];
const rental = [
  {
    id: 3,
    image: "/assets/images/r3.jpg",
    title: "Dalaba Luxury Apartments",
    description:
      "3 bathrooms Fully furnished Free wifi All rooms Air-conditioned 24-hour man security with cctv surveillance, 24-hour water and electricity backup",
    price: "Price: £49.99 per night",
  },
];

const Services = () => {
  const [substring, setSubString] = useState<number>(25);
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
            src="/assets/images/services-banner.png"
          />
          <div className="w-full h-full bg-black/50 absolute" />
        </div>
        <div className="absolute top-44 xl:top-44 sm:top-10 md:top-40 xl:left-20 px-4 md:0 lg:right-60 xl:w-1/2">
          <h1 className="text-white font-bold text-2xl sm:text-4xl sm:leading-[52px] font-sans">
            Elevate Your Real Prime Homes Experience
          </h1>
          <p className="text-white py-4 font-medium text-xs sm:text-sm md:text-base">
            Welcome to Prime Homes, where your real estate aspirations meet
            expert guidance. Explore our comprehensive range of services, each
            designed to cater to your unique needs and dreams.
          </p>
        </div>
      </div>
      <ExploreComp />
      <FeaturedPropertiesHeading
        title="Unlock Property Value"
        description="Selling your property should be a rewarding experience, and at Prime Homes, we make sure it is. Our Property Selling Service is designed to maximize the value of your property, ensuring you get the best deal possible. Explore the categories below to see how we can help you at every step of your selling journey"
        showBtn={false}
      />
      <PropertyValuesComp data={propertyValue} />
      <div className="xl:max-w-[80vw]">
        <FeaturedPropertiesHeading
          title="Construction Management"
          description="Owning a property should be a pleasure, not a hassle. Prime Homes Property Management Service takes the stress out of property ownership, offering comprehensive solutions tailored to your needs. Explore the categories below to see how we can make property management effortless for you"
          showBtn={false}
        />
      </div>
      <PropertyValuesComp
        construction
        data={constructionManagement}
        titleProp={false}
      />
      <div className="grid xl:grid-cols-2 items-center justify-between">
        <div>
          <FeaturedPropertiesHeading
            title="Smart Investments, Informed Decisions"
            description="Building a real estate portfolio requires a strategic approach. Prime Homes Investment Advisory Service empowers you to make smart investments and informed decisions."
            showBtn={false}
          />
          <div className="pl-0 xl:pl-0">
            <FrequentlyAskedQuestions
              btnClassName="!text-black"
              col1
              data={smartInvestment}
            />
          </div>
        </div>
        <div className="pl-4 xl:pl-0">
          <PropertyValuesComp construction cols2 data={investment} />
        </div>
      </div>
      <div className="grid xl:grid-cols-2 items-center justify-between">
        <div className="pl-0 xl:pl-0">
          <FeaturedPropertiesHeading
            title="Content Management"
            description="Building a real estate portfolio requires a strategic approach. Prime Homes Investment Advisory Service empowers you to make smart investments and informed decisions."
            showBtn={false}
          />
          <div className="pl-0 xl:pl-0">
            <FrequentlyAskedQuestions col1 data={contentManagement} />
          </div>
        </div>
        <div className="pl-4 xl:pl-0">
          <PropertyValuesComp construction cols2 data={content} />
        </div>
      </div>
      <div className="grid xl:grid-cols-2 items-center justify-between">
        <div className="pl-0 xl:pl-0">
          <FeaturedPropertiesHeading
            title="Rentals"
            description="Welcome to your new home! Nestled in the heart of  Dalaba , this spacious 3-bedroom, 2-bathroom house offers the perfect blend of comfort and convenience"
            showBtn={false}
          />
        </div>
      </div>
      {/* <div className="mx-4 xl:mx-20 grid sm:grid-cols-2 xl:grid-cols-3 gap-x-5">
        {rental.map(({ id, image, title, description, price }) => (
          <div
            key={id}
            className="rounded-xl border !max-h-min bg-[#162B6F] hover:scale-105 hover:shadow-sm shadow transition-all duration-700 hover:bg-gray-200 hover:text-black text-white border-black text-center my-4"
          >
            <div className="relative h-60 mb-5 w-full rounded-t-xl">
              <Image
                alt={title}
                fill
                className="absolute rounded-t-xl"
                src={image}
              />
            </div>
            <div className="px-4 text-lg  font-medium">{title}</div>
            <div className="px-4 py-2">
              {description?.length > 25
                ? `${description?.substring(0, substring) + "..."}`
                : description}
              {substring === 25 ? (
                <button
                  className="text-sm underline"
                  onClick={() => {
                    setSubString(description.length);
                  }}
                >
                  {" "}
                  &nbsp;Read more
                </button>
              ) : (
                <button className="text-sm" onClick={() => setSubString(25)}>
                  &nbsp;Close
                </button>
              )}
            </div>
            <div className="px-4 pb-5">{price}</div>
          </div>
        ))}
      </div> */}
      <div className="relative w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <Cards
          propertiesGrid
          slide={false}
          kololiSand={true}
          data={kololiSand}
        />
        <Cards
          slide={false}
          kololiSand={false}
          relaxWater={true}
          propertiesGrid
          data={waterFont}
        />
        <div>
          <Cards
            slide={false}
            kololiSand={false}
            relaxWater={false}
            tanji={true}
            propertiesGrid
            data={tanjiFont}
          />
        </div>
      </div>
      <EstateJourney />
    </>
  );
};

export default Services;
