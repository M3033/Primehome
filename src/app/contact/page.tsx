"use client";
import {
  Button,
  Cards,
  ContactForm,
  EstateJourney,
  FeaturedPropertiesHeading,
  NavbarComp,
} from "@/components";
import { Metadata } from "next";
import Image from "next/image";
import { useState } from "react";

// export const metadata: Metadata = {
//   title: "Contact Us - Prime Homes",
//   description:
//     "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards. We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
// };

const data = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    description:
      "Our main headquarters serve as the heart of Prime Homes Located in the bustling city center, this is where our core team of experts operates, driving the excellence and innovation that define us.",
    option1: "info@primehomesltd.com",
    option2: "220 2252662 / 5400403",
    option3: "Sukuta Traffic Lights Ingco Building",
    headquarter: "Main Headquarters",
  },
  {
    id: 2,
    title: "Seaside Serenity Villa",
    description:
      "Our main headquarters serve as the heart of Prime Homes Located in the bustling city center, this is where our core team of experts operates, driving the excellence and innovation that define us.",
    option1: "info@primehomesltd.com",
    option2: "220 2252662 / 5400403",
    option3: "Sukuta Traffic Lights Ingco Building",
    headquarter: "Main Headquarters",
  },
];
const listItems = [
  {
    id: 1,
    title: "Find Your Dream Home",
    imagePath: "/assets/images/e1.png",
  },
  {
    id: 2,
    title: "Unlock Property Value",
    imagePath: "/assets/images/e2.png",
  },
  {
    id: 3,
    title: "Effortless Construction",
    imagePath: "/assets/images/e3.png",
  },
  {
    id: 4,
    title: "Smart Investments, Informed Decisions",
    imagePath: "/assets/images/e4.png",
  },
];

const ContactScreen = () => {
  const [active, setActive] = useState<string>("all");
  return (
    <>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <div className="relative">
        <div className="relative h-[50vh] sm:h-[50vh] xl:h-screen w-full">
          <Image
            fill
            alt={"close"}
            objectFit="cover"
            className="absolute"
            src="/assets/images/home-banner.png"
          />
          <div className="w-full h-full bg-black/50 absolute" />
        </div>
        <div className="absolute top-24 xl:top-20 sm:top-40 md:top-18 xl:left-20 px-4 md:0 lg:right-60 xl:w-1/2">
          <h1 className="text-white font-bold text-xl sm:text-3xl sm:leading-[52px] font-sans">
            Discover Your Dream Property, Construction and Agriculture with
            Prime Homes
          </h1>
          <p className="text-white py-4 font-medium">
            Your journey to finding the perfect property begins here. Explore
            our listings to find the home that matches your dreams.
          </p>
        </div>
        <div className="border-[#262626] border-y-[10px] bg-[#141414]">
          <div className=" grid grid-cols-2 md:grid-cols-3 xl:flex items-center  justify-between mx-4 xl:mx-20 my-6 gap-5">
            {listItems.map(({ id, title, imagePath }) => (
              <div
                key={id}
                className="border flex-1 bg-[#1A1A1A] border-[#262626] py-3 h-[9rem] flex flex-col items-center justify-center relative rounded-md"
              >
                <Image
                  width={14}
                  height={14}
                  alt={"arrow-up"}
                  className="self-center absolute right-4 top-4 cursor-pointer"
                  src="/assets/images/arrow-up.png"
                />
                <div className="relative w-14 h-14 mt-4">
                  <Image
                    fill
                    className="absolute"
                    alt={"Explore"}
                    src={imagePath}
                  />
                </div>
                <h2 className="text-center py-3 font-medium text-sm text-gray-800">
                  {title}
                </h2>
              </div>
            ))}
          </div>
        </div>
        <FeaturedPropertiesHeading showTitle={false} />
        <ContactForm />
        <FeaturedPropertiesHeading
          whatsapp
          description="Welcome to Prime Homes! We're here to help you find your dream home. Reach out to us on WhatsApp to inquire about our listings, schedule a viewing, or ask about our services. Our team is ready to assist you with all your real estate needs. Send us a message to get started!."
          title="Chat with us on whatsapp"
          showBtn
          titleBtn="Chat with us now"
        />
        <div className="-mt-10 lg:-mt-0">
          <FeaturedPropertiesHeading
            description="Prime Homes is here to serve you across multiple locations. Whether you're looking to meet our team, discuss real estate opportunities, or simply drop by for a chat, we have offices conveniently located to serve your needs. Explore the categories below to find the Estatein office nearest to you"
            title="Discover Our Office Locations"
          />
        </div>
        <div className="grid grid-cols-3 gap-5 mb-4 lg:mb-8 mx-4 xl:mx-20 xl:w-1/3">
          <Button
            onClick={() => setActive("all")}
            title={"All"}
            className={
              active === "all" ? "bg-black" : "bg-white border !text-black"
            }
          />
          <Button
            className={
              active === "regional" ? "bg-black" : "bg-white border !text-black"
            }
            onClick={() => setActive("regional")}
            title={"Regional"}
          />
          <Button
            className={
              active === "international"
                ? "bg-black"
                : "bg-white border !text-black"
            }
            onClick={() => setActive("international")}
            title={"International"}
          />
        </div>
        <Cards data={data} address />
        <div className="mx-4 xl:mx-20">
          <div className="relative h-[18rem] sm:h-[25rem] lg:h-[50rem] w-full">
            <Image
              fill
              alt={"close"}
              objectFit="contain"
              className="absolute"
              src="/assets/images/explore.png"
            />
          </div>
        </div>
        <EstateJourney />
      </div>
    </>
  );
};

export default ContactScreen;
